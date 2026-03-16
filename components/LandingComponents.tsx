"use client";

import React from 'react';
import { MaterialSymbol } from './MaterialSymbol';

export const Hero = () => {
  return (
    <section className="px-6 py-12 lg:px-20 lg:py-24 bg-background-beige">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary w-fit border border-primary/20">
              Over 150k Meals Saved
            </span>
            <h1 className="text-5xl lg:text-[80px] font-[900] leading-[1] tracking-tight text-charcoal">
              Turning Leftovers into <span className="text-primary italic">Life-Saving</span> Meals
            </h1>
            <p className="text-lg lg:text-xl text-slate-600 max-w-[540px] leading-relaxed">
              Connecting world-class hotels with volunteer "Angels" to ensure surplus gourmet food reaches those in need, fresh and within the hour.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary h-14 px-10">
              Hotel Partnership
            </button>
            <button className="btn-secondary h-14 px-10">
              Become an Angel
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div 
            className="aspect-[4/5] w-full rounded-[2.5rem] overflow-hidden shadow-2xl grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-[2rem] shadow-soft flex items-center gap-6 border border-primary/10 backdrop-blur-sm bg-white/90">
            <div className="flex -space-x-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="size-12 rounded-full border-4 border-white bg-slate-200" />
              ))}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Active Angels</p>
              <p className="text-2xl font-black text-charcoal">2,400+ Nearby</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const StatsBar = () => {
    const stats = [
        { label: "Meals Saved", value: "150,000+", icon: "restaurant", trend: "+12% this month" },
        { label: "Partner Hotels", value: "450+", icon: "hotel", trend: "+15% growth" },
        { label: "Delivery Angels", value: "2,400", icon: "delivery_dining", trend: "+8% active" }
    ];

    return (
        <section className="px-6 py-16 lg:px-20 bg-white">
            <div className="max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {stats.map((stat, i) => (
                    <div key={i} className="card group hover:border-primary/30 transition-all cursor-default">
                        <div className="size-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                            <MaterialSymbol name={stat.icon} size={32} />
                        </div>
                        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] mb-2">{stat.label}</p>
                        <p className="text-4xl font-black text-charcoal mb-2">{stat.value}</p>
                        <div className="flex items-center gap-2 text-accent-success text-sm font-bold">
                            <MaterialSymbol name="trending_up" size={16} />
                            <span>{stat.trend}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export const Workflow = () => {
  const steps = [
    { title: "Hotels List Surplus", desc: "At the end of service, staff log high-quality leftovers in our portal.", icon: "storefront" },
    { title: "Angels Get Notified", desc: "Our algorithm alerts nearby volunteer Angels based on location.", icon: "notifications_active" },
    { title: "Meals Delivered", desc: "Angels deliver packed meals to vetted shelters within minutes.", icon: "auto_awesome" }
  ];

  return (
    <section className="px-6 py-24 lg:px-20 bg-background-beige" id="how-it-works">
      <div className="max-w-[1240px] mx-auto text-center">
        <h2 className="text-4xl lg:text-5xl font-black mb-16 text-charcoal">How the Magic Happens</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="size-24 rounded-[2rem] bg-white text-primary flex items-center justify-center mb-8 shadow-soft group-hover:bg-primary group-hover:text-white transition-all duration-500 border border-primary/5">
                <MaterialSymbol name={step.icon} size={44} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-charcoal">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed max-w-[300px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Testimonials = () => {
  const reviews = [
    { name: "Marcus Thorne", role: "Head Chef, Grand Plaza", text: "We used to feel terrible seeing gourmet meals go to waste. Secret Angels has turned our surplus into a source of pride.", img: "https://i.pravatar.cc/150?u=marcus" },
    { name: "Sarah Jenkins", role: "Volunteer Angel", text: "The app makes it so easy. I can pick up meals on my bike ride home and know exactly where they are needed.", img: "https://i.pravatar.cc/150?u=sarah" }
  ];

  return (
    <section className="px-6 py-24 lg:px-20 bg-white" id="testimonials">
      <div className="max-w-[1240px] mx-auto">
        <h2 className="text-4xl font-black mb-16 text-center text-charcoal">Voices of the Network</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {reviews.map((rev, i) => (
            <div key={i} className="card flex flex-col gap-8 hover:-translate-y-2 transition-transform">
               <div className="flex items-center gap-4">
                 <div className="size-16 rounded-full bg-slate-100 overflow-hidden border-2 border-primary/10">
                   <img src={rev.img} alt={rev.name} className="w-full h-full object-cover" />
                 </div>
                 <div>
                   <h4 className="font-bold text-lg text-charcoal">{rev.name}</h4>
                   <p className="text-xs text-slate-400 font-black uppercase tracking-widest">{rev.role}</p>
                 </div>
               </div>
               <p className="text-xl italic text-charcoal leading-relaxed font-semibold">"{rev.text}"</p>
               <div className="flex text-primary">
                 {[1, 2, 3, 4, 5].map(j => <MaterialSymbol key={j} name="star" size={20} />)}
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CTABanner = () => {
    return (
        <section className="px-6 py-24 lg:px-20 bg-background-beige">
            <div className="max-w-[1100px] mx-auto bg-charcoal text-white rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                     <MaterialSymbol name="volunteer_activism" size={240} />
                </div>
                <div className="relative z-10 max-w-[700px] mx-auto">
                    <h2 className="text-4xl lg:text-6xl font-black mb-8 leading-tight">Ready to save your first meal?</h2>
                    <p className="text-xl text-slate-400 mb-12 leading-relaxed">Join hundreds of luxury hotels and thousands of volunteers in our mission to eliminate urban food waste.</p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <button className="h-16 px-12 bg-primary text-charcoal font-black rounded-2xl hover:scale-105 active:scale-95 transition-all">Register Your Hotel</button>
                        <button className="h-16 px-12 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl transition-all backdrop-blur-md border border-white/10">Download Angel App</button>
                    </div>
                </div>
            </div>
        </section>
    );
};
