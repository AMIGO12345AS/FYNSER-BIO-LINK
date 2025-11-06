'use client';

import {
  collection,
  onSnapshot,
  query,
  where,
  type DocumentData,
  type Query,
  type Firestore,
  type CollectionReference,
  type DocumentReference,
} from 'firebase/firestore';
import { useEffect, useState, useMemo } from 'react';
import { useFirestore } from './provider';

type FirebaseQuery =
  | CollectionReference<DocumentData>
  | DocumentReference<DocumentData>
  | Query<DocumentData>
  | null;

export function useCollection<T>(firebaseQuery: FirebaseQuery) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore || !firebaseQuery) {
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(firebaseQuery as Query, (snapshot) => {
      const allDocs: T[] = [];
      snapshot.forEach((doc) => {
        allDocs.push({ id: doc.id, ...doc.data() } as T & { id: string });
      });
      setData(allDocs);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, firebaseQuery]);

  return { data, loading };
}
