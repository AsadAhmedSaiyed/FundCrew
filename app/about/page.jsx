"use client";
import React from "react";
import Card from "../components/Card";
import Image from "next/image";

export default function About() {
    return (
        <div className="max-w-4xl mx-auto py-10 px-4">
            <Card className="p-10 mb-10">
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-fuchsia-400 mb-6 text-center">
                    About FundCrew
                </h1>

                <div className="flex flex-col gap-6 text-gray-300 leading-relaxed text-lg">
                    <p>
                        Welcome to <span className="text-white font-semibold">FundCrew</span>, the future of creative funding.
                        We believe that every creator deserves a platform that matches their ambition—one that is beautiful,
                        transparent, and built for growth.
                    </p>

                    <p>
                        Born from the need for a modern alternative to traditional crowdfunding, FundCrew combines
                        sleek aesthetic design with powerful financial tools. We enable fans to support their favorite
                        artists, developers, and writers directly, with zero friction.
                    </p>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="p-8">
                    <h2 className="text-2xl font-bold mb-4 text-white">Our Mission</h2>
                    <p className="text-gray-400">
                        To democratize patronage. We're removing the barriers between creators and their community,
                        making it easier than ever to build a sustainable creative career.
                    </p>
                </Card>

                <Card className="p-8">
                    <h2 className="text-2xl font-bold mb-4 text-white">The Tech</h2>
                    <p className="text-gray-400">
                        Built with Next.js and powered by Stripe, platform security and performance are our top priorities.
                        Our glassmorphic interface isn't just for show—it's designed to highlight what matters most: your work.
                    </p>
                </Card>
            </div>
        </div>
    );
}
