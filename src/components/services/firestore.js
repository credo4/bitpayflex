import {
  getFirestore,
  collection,
  addDoc,
  updateDoc,
  getDocs,
  doc,
} from "firebase/firestore";
// @ts-ignore
import { app } from "../../firebase"; // Assurez-vous que le chemin est correct
const db = getFirestore(app);

// Fonction pour enregistrer une transaction
export async function enregistrerTransaction(transactions) {
  try {
    await addDoc(collection(db, "transactions"), transactions);
  } catch (e) {
    console.error(
      "Erreur lors de l'enregistrement de la transaction :",
      e.code,
      e.message,
      e
    );
    throw e;
  }
}

// Fonction pour récupérer les transactions
export async function getTransactions() {
  try {
    const snapshot = await getDocs(collection(db, "transactions"));
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Erreur lors de la récupération des transactions :", error);
    throw error;
  }
}

// Fonction pour mettre à jour le statut d'une transaction
export async function updateTransactionStatus(id, status) {
  const ref = doc(db, "transactions", id);
  await updateDoc(ref, { status });
}
