"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

// Varian Framer Motion untuk animasi masuk
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as const,
    },
  },
};

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsModalOpen(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex-center flex-col min-h-screen bg-neutral-950 text-white p-8">
      <motion.div
        className="text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <p className="text-xl text-neutral-400 mb-2">👋 HI, my name is</p>
        <h1 className="text-6xl md:text-8xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
          IAL
        </h1>
        <p className="text-2xl text-neutral-300 mx-auto mb-12">
          Welcome to my Landing Page. Feel free to explore my portfolio!
        </p>

        <Button
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-6 text-lg rounded-full bg-pink-600 hover:bg-pink-700"
        >
          View Portfolio Now
        </Button>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="bg-neutral-900 border-neutral-800 text-white rounded-xl w-full">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-pink-500">
              My Portfolio
            </DialogTitle>
            <DialogDescription className="text-neutral-400">
              Thank you for visiting. Click the link below to see my project
              details.
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <p className="text-lg mb-4">Ready to see my work?</p>
          </div>

          <DialogFooter>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button
              asChild
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full"
            >
              {/* Ganti dengan URL Portofolio Anda yang sebenarnya */}
              <Link
                href="https://my-porto-omega-lemon.vercel.app"
                target="_blank"
                onClick={() => setIsModalOpen(false)}
              >
                Visit Portfolio
              </Link>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
