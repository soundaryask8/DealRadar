import {
    createUserWithEmailAndPassword,
    sendEmailVerification,
    updateProfile,
    signOut,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    getAdditionalUserInfo,
    deleteUser,
} from "firebase/auth";

import {
    doc,
    runTransaction,
    serverTimestamp
} from "firebase/firestore";
import { auth, db } from "../config/firebase";


export async function createUserProfile(user, displayName) {
  const userRef = doc(db, "users", user.uid);

  await runTransaction(db, async (transaction) => {
    const userSnapshot = await transaction.get(userRef);

    // Create a profile only if one doesn't already exist
    if (!userSnapshot.exists()) {
      transaction.set(userRef, {
        uid: user.uid,
        email: user.email,
        displayName: displayName || user.displayName || "",
        role: "user",
        createdAt: serverTimestamp()
      });
    }
  });
}


export async function registerUser(name, email, password) {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  );

  const user = userCredential.user;

  await updateProfile(user, {
    displayName: name
  });
  
  await createUserProfile(user, name);
  await sendEmailVerification(user);

  return {
    email: user.email,
    name: user.displayName
  };
}

export async function loginUser(email, password){
    const userCredential= await signInWithEmailAndPassword(
        auth,email,password 
    );
    const user=userCredential.user;
    await user.reload();
    if(!user.emailVerified){
        await signOut(auth);
        throw new Error("Please verify your email before logging in.");

    }
    return user;
}

export async function resendVerificationEmail() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please register again to request verification.");
  }

  if (user.emailVerified) {
    throw new Error("Your email is already verified.");
  }

  await sendEmailVerification(user);
}

export async function googleRegister() {
  const provider = new GoogleAuthProvider();

  provider.setCustomParameters({
    prompt: "select_account"
  });

  const result = await signInWithPopup(auth, provider);

  const user = result.user;

  if (!user.emailVerified) {
    await signOut(auth);
    throw new Error("Please use a verified Google account.");
  }
  await createUserProfile(user, user.displayName);
  return user;
}

export async function googleLogin() {
  const provider = new GoogleAuthProvider();

  const result = await signInWithPopup(auth, provider);

  const user = result.user;

  const additionalInfo = getAdditionalUserInfo(result);

  // Check whether this is a newly created account
  if (additionalInfo?.isNewUser) {
    await deleteUser(user);

    throw new Error(
      "Account not found. Please register first."
    );
  }

  if (!user.emailVerified) {
    await signOut(auth);

    throw new Error("Please verify your email first.");
  }

  return user;
}