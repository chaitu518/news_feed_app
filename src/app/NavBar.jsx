'use client';

import React, { useState, useEffect } from 'react'
import Fetch from './Fetch'


const NavBar = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await Fetch();
        setNews(data);
        console.log(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
    <div className="bg-blue-600 text-white shadow-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <h1 className="text-2xl font-semibold tracking-tight">News Feed</h1>
        <nav>
          <ul className="flex items-center gap-6 text-sm font-medium uppercase tracking-wide">
            <li className="transition hover:text-blue-100">Home</li>
            <li className="transition hover:text-blue-100">About</li>
            <li className="transition hover:text-blue-100">Contact</li>
          </ul>
        </nav>
      </div>
    </div>
    <div className="grid gap-4 bg-blue-200/30 p-4 sm:grid-cols-2 lg:grid-cols-3">
      {news.map((item, index) => (
        <div
          key={index}
          className="rounded-lg bg-white/90 p-5 shadow-lg ring-1 ring-white/40 transition hover:-translate-y-1 hover:shadow-xl"
        >
          { (
              <img
                src={item.imageUrl && item.imageUrl.trim().length > 0 ? item.imageUrl : '/news.jpg'}
                alt={item.title ?? 'News image'}
                className="mb-3 h-40 w-full rounded-md object-cover"
              />
            )}
          <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
          {item.summary && <p className="mt-2 text-sm text-slate-700">{item.summary}</p>}
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              className="mt-3 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Read more →
            </a>
          )}

        </div>
      ))}
    </div>
    </>
  )
}

export default NavBar