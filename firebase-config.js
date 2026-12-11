// Configuração do Firebase (login e sincronização).
// Estes valores identificam o projeto e podem ficar públicos: quem protege
// os dados são as regras do arquivo firestore.rules.
// Enquanto estiver null, o app salva os dados só no aparelho.
window.FIREBASE_CONFIG = null;

/* Depois de criar o projeto no Firebase, troque a linha acima por algo assim:
window.FIREBASE_CONFIG = {
  apiKey: "...",
  authDomain: "....firebaseapp.com",
  projectId: "...",
  storageBucket: "....appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
*/
