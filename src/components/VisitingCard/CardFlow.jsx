"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Editor from "./Editor";
import CardSelection from "./CardSelection";
import { ArrowLeft } from "lucide-react";

export default function CardFlow() {
  const [view, setView] = useState("selection"); // 'selection' | 'editor'

  const handleCardSelect = (cardId) => {
    if (cardId === "standard") {
      setView("editor");
    }
  };

  return (
    <div className="w-full">
        <AnimatePresence mode="wait">
            {view === "selection" ? (
                <motion.div
                    key="selection"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                     <div className="mb-8 text-center">
                        <h2 className="text-2xl font-semibold text-gray-800">Choose Your Card Style</h2>
                        <p className="text-gray-500 mt-2">Select a template to start customization</p>
                    </div>
                    <CardSelection onSelect={handleCardSelect} />
                </motion.div>
            ) : (
                <motion.div
                    key="editor"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                >
                    <button 
                        onClick={() => setView("selection")}
                        className="flex items-center text-sm text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Templates
                    </button>
                    <Editor />
                </motion.div>
            )}
        </AnimatePresence>
    </div>
  );
}
