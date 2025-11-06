'use client';

import {
  collection,
  onSnapshot,
  query,
  where,
  type DocumentData,
  type Query,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useFirestore } from './provider';

export function useCollection<T>(path: string, field?: string, value?: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore) return;

    let colQuery: Query;

    if (field && value) {
      colQuery = query(collection(firestore, path), where(field, '==', value));
    } else {
      colQuery = collection(firestore, path);
    }

    const unsubscribe = onSnapshot(colQuery, (snapshot) => {
      const allDocs: T[] = [];
      snapshot.forEach((doc) => {
        allDocs.push({ id: doc.id, ...doc.data() } as T & { id: string });
      });
      setData(allDocs as T[]);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, path, field, value]);

  return { data, loading };
}
