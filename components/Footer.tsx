'use client';

import { getData } from '../lib/data';

export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-neutral-950 text-white border-t border-neutral-900 text-center">
      <p className="text-sm text-neutral-500">
        © {new Date().getFullYear()} {getData().profile.name}. Built from scratch, by hand.
      </p>
    </footer>
  );
}