'use client';

import {
  onSnapshot,
  type DocumentData,
  type Query,
  type Firestore,
  type CollectionReference,
  type DocumentReference,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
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
      setData([]);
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
    }, (error) => {
      console.error("Error fetching collection:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, firebaseQuery]);

  return { data, loading };
}

export function useDoc<T>(firebaseQuery: DocumentReference | null) {
  const [data, setData] = useState<T | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const firestore = useFirestore();

  useEffect(() => {
    if (!firestore || !firebaseQuery) {
      setData(undefined);
      setLoading(false);
      return;
    }

    const unsubscribe = onSnapshot(firebaseQuery, (doc) => {
      if (doc.exists()) {
        setData({ id: doc.id, ...doc.data() } as T & { id: string });
      } else {
        setData(undefined);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching document:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firestore, firebaseQuery]);

  return { data, loading };
}
