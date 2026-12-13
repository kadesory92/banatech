import React from 'react';

export default function Blog() {
  const articles = [
    { title: "Vers un Intranet Souverain en Afrique", category: "Télécoms", date: "10 Déc 2026", color: "bg-indigo-100 text-indigo-700" },
    { title: "Fabrication locale de PCB : les défis", category: "Électronique", date: "05 Déc 2026", color: "bg-emerald-100 text-emerald-700" },
    { title: "Systèmes embarqués et artisanat", category: "Innovation", date: "28 Nov 2026", color: "bg-amber-100 text-amber-700" }
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Actualités & Réflexions</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((a, i) => (
            <article key={i} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className={`h-40 bg-gradient-to-br ${i === 0 ? 'from-indigo-500 to-purple-500' : i === 1 ? 'from-emerald-500 to-teal-500' : 'from-amber-500 to-orange-500'}`}></div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                  <span className={`${a.color} px-2 py-1 rounded-full font-medium`}>{a.category}</span>
                  <span>{a.date}</span>
                </div>
                <h3 className="font-bold text-lg mb-2 hover:text-indigo-600 cursor-pointer">{a.title}</h3>
                <p className="text-gray-600 text-sm">Lire l'article complet sur nos avancées et nos réflexions concernant l'indépendance technologique.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}