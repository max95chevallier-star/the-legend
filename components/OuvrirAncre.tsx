"use client";

import { useEffect } from "react";

// Une adresse #… qui vise un bloc replié : l'ouvre, puis y descend.
export default function OuvrirAncre() {
  useEffect(() => {
    const ouvrir = () => {
      const cible = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!cible) return;
      const bloc = cible.closest("details");
      if (bloc) bloc.open = true;
      cible.scrollIntoView();
    };
    ouvrir();
    addEventListener("hashchange", ouvrir);
    return () => removeEventListener("hashchange", ouvrir);
  }, []);
  return null;
}
