import { ObjectId, type WithId } from 'mongodb';

import { getCollection } from './mongodb';
import type { Order, OrderCustomer, OrderItem, OrderStatus } from '@/lib/types';

const COLLECTION_NAME = 'orders';

type OrderDocument = {
  _id?: ObjectId;
  userId?: string;
  userEmail?: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: 'cod' | 'card';
  status: OrderStatus;
  customer: OrderCustomer;
  createdAt: Date;
  updatedAt: Date;
};

function mapOrder(doc: WithId<OrderDocument>): Order {
  return {
    id: doc._id.toHexString(),
    userId: doc.userId,
    userEmail: doc.userEmail,
    items: doc.items,
    subtotal: doc.subtotal,
    shippingFee: doc.shippingFee,
    total: doc.total,
    paymentMethod: doc.paymentMethod,
    status: doc.status,
    customer: doc.customer,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

export async function createOrder(order: {
  userId?: string;
  userEmail?: string;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: 'cod' | 'card';
  status?: OrderStatus;
  customer: OrderCustomer;
}): Promise<Order> {
  const collection = await getCollection<OrderDocument>(COLLECTION_NAME);
  const now = new Date();
  const doc: OrderDocument = {
    ...order,
    status: order.status ?? 'pending',
    createdAt: now,
    updatedAt: now,
  };

  const result = await collection.insertOne(doc);
  return mapOrder({ _id: result.insertedId, ...doc } as WithId<OrderDocument>);
}

export async function listOrdersByUser(userId: string): Promise<Order[]> {
  const collection = await getCollection<OrderDocument>(COLLECTION_NAME);
  const docs = await collection.find({ userId }).sort({ createdAt: -1 }).toArray();
  return docs.map((doc) => mapOrder(doc as WithId<OrderDocument>));
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  const collection = await getCollection<OrderDocument>(COLLECTION_NAME);
  const doc = await collection.findOne({ _id: new ObjectId(orderId) });
  if (!doc) {
    return null;
  }
  return mapOrder(doc as WithId<OrderDocument>);
}
