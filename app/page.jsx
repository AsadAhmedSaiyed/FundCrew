"use client";
import React from "react";
import Button from "./components/Button";
import Card from "./components/Card";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20">

      {/* Hero Section */}
      <section className="relative flex flex-col lg:flex-row items-center justify-center gap-16 mt-10">
        <div className="flex-1 flex flex-col gap-6 items-start z-10">
          <div className="inline-block px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm font-medium mb-2 backdrop-blur-md">
            🚀 The #1 Platform for Creators
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            Fund Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">
              Creative Vision
            </span>
          </h1>
          <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
            FundCrew empowers you to turn your passion into a sustainable career.
            Get funded by fans who love what you do. No hidden fees.
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Link href="/login">
              <Button variant="primary" className="!px-8 !py-4 text-lg">
                Start My Page
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="glass" className="!px-8 !py-4 text-lg">
                Learn More
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-4 mt-8 text-sm text-gray-500 font-medium">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-8 h-8 rounded-full border-2 border-black bg-gray-700 flex items-center justify-center text-xs text-white`}>
                  {i}
                </div>
              ))}
            </div>
            <p>Trusted by 10,000+ creators</p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex-1 w-full max-w-[600px] relative">
          <div className="absolute inset-0 bg-violet-600/20 blur-[100px] -z-10 rounded-full mix-blend-screen opacity-50"></div>
          <Card className="!bg-transparent !border-0 !shadow-none">
            <Image
              src="/hero.png"
              alt="FundCrew Hero"
              width={600}
              height={600}
              className="w-full h-auto object-cover rounded-3xl shadow-2xl border border-white/10 hover:scale-[1.02] transition-transform duration-500"
              priority
            />
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Why Choose FundCrew?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to build a community and earn from your work,
            wrapped in a stunning glassmorphic interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-8 flex flex-col gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center text-2xl">
              💎
            </div>
            <h3 className="text-xl font-bold">Premium Design</h3>
            <p className="text-gray-400">
              Your page looks professional out of the box. Impress your sponsors with a top-tier aesthetic.
            </p>
          </Card>
          <Card className="p-8 flex flex-col gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl">
              ⚡
            </div>
            <h3 className="text-xl font-bold">Instant Payouts</h3>
            <p className="text-gray-400">
              Connect Stripe and get paid directly. No holding periods, just liquidity for your creativity.
            </p>
          </Card>
          <Card className="p-8 flex flex-col gap-4 hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-2xl">
              🤝
            </div>
            <h3 className="text-xl font-bold">Community First</h3>
            <p className="text-gray-400">
              Built-in tools to engage with your supporters via posts, polls, and exclusive rewards.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA/Banner */}
      <section className="relative mt-10">
        <Card className="p-12 text-center !bg-gradient-to-r !from-violet-900/50 !to-indigo-900/50">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to Start?</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Join thousands of creators who are funding their dreams on FundCrew.
            It's free to start.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/login?dest=public">
              <Button variant="primary" className="!px-10 !py-3">
                Join Now
              </Button>
            </Link>
          </div>
        </Card>
      </section>

    </div>
  );
}
