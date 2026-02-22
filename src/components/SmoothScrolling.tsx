"use client";

import React from "react";

export default function SmoothScrolling({ children }: { children: React.ReactNode }) {
    return (
        <div className="scroll-smooth">
            {children}
        </div>
    );
}
