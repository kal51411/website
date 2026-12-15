"use client";

import React from "react";
import type { FileId } from "@/data/filesystem";
import { PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

export function MarkdownViewer({ fileId }: { fileId: FileId }) {
  if (fileId === "about_me.md") {
    return (
      <article className="mx-auto max-w-3xl px-6 py-7 font-sans text-gray-800 sm:px-8 sm:py-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          🙋🏻‍♂️ About Me
        </h1>

        <h2 className="mt-6 mb-3 text-2xl font-bold text-black">👋 Hello!</h2>
        <p className="mb-4 text-base leading-relaxed text-gray-800">
          I&apos;m <strong className="font-semibold text-black">{PROFILE.name}</strong>{" "}
          (<code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-gray-900">@{PROFILE.handle}</code>), an{" "}
          <strong className="font-semibold text-black">AI &amp; ML builder</strong> and{" "}
          <strong className="font-semibold text-black">{PROFILE.degree}</strong> student at{" "}
          <strong className="font-semibold text-black">{PROFILE.college}</strong> in{" "}
          <strong className="font-semibold text-black">{PROFILE.location}</strong> ({PROFILE.period}).
        </p>

        <h2 className="mt-8 mb-3 text-2xl font-bold text-black">⚙️ What I Build</h2>
        <p className="mb-4 text-base leading-relaxed text-gray-800">
          I focus on turning machine learning and LLM research into structured, reliable software systems:
        </p>
        <ul className="mb-4 ml-2 list-inside list-disc space-y-2 text-gray-800">
          <li className="leading-relaxed">
            <strong className="font-semibold text-black">Hybrid Retrieval &amp; RAG Pipelines:</strong>{" "}
            Combining dense vector search, BM25, Reciprocal Rank Fusion, HyDE, and cross-encoder reranking over FastAPI.
          </li>
          <li className="leading-relaxed">
            <strong className="font-semibold text-black">Multi-Agent &amp; Quantitative ML:</strong>{" "}
            Pairing calibrated XGBoost signals (Brier score &amp; Expected Calibration Error) with LangGraph reasoning and walk-forward validation.
          </li>
          <li className="leading-relaxed">
            <strong className="font-semibold text-black">Full-Stack AI Products:</strong>{" "}
            Shipping Next.js 14 + TypeScript frontends backed by FastAPI, PostgreSQL/PostGIS, Redis, and Celery.
          </li>
        </ul>

        <h2 className="mt-8 mb-3 text-2xl font-bold text-black">📬 Let&apos;s Connect!</h2>
        <p className="mb-4 text-base leading-relaxed text-gray-800">
          Always open to discussing AI engineering, ML systems, or collaborations.
        </p>
        <ul className="ml-2 list-inside list-disc space-y-2 text-gray-800">
          <li>
            <strong className="font-semibold text-black">Email:</strong>{" "}
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              {PROFILE.email}
            </a>
          </li>
          <li>
            <strong className="font-semibold text-black">Phone:</strong>{" "}
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              {PROFILE.phone}
            </a>
          </li>
          <li>
            <strong className="font-semibold text-black">GitHub:</strong>{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              github.com/{PROFILE.handle}
            </a>
          </li>
          <li>
            <strong className="font-semibold text-black">LinkedIn:</strong>{" "}
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:text-blue-700 hover:underline"
            >
              linkedin.com/in/kal7413323
            </a>
          </li>
        </ul>
      </article>
    );
  }

  if (fileId === "projects.md") {
    return (
      <article className="mx-auto max-w-3xl px-6 py-7 font-sans text-gray-800 sm:px-8 sm:py-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          🚀 Projects
        </h1>

        {PROJECTS.map((project) => (
          <section key={project.id} className="mb-8 border-b border-gray-200 pb-6 last:border-b-0 last:pb-0">
            <h2 className="mt-2 mb-2 text-2xl font-bold text-black sm:text-3xl">
              {project.title}
            </h2>
            <p className="mb-4 text-base leading-relaxed text-gray-800">
              <em className="italic text-gray-700">{project.stack.join(", ")}</em>
              <span className="mx-2 text-gray-400">|</span>
              <span className="font-mono text-xs text-gray-500">{project.year}</span>
              <span className="mx-2 text-gray-400">|</span>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:text-blue-700 hover:underline"
              >
                GitHub
              </a>
            </p>
            <p className="mb-4 text-base leading-relaxed text-gray-800">
              {project.description}
            </p>
            <p className="mb-3 font-mono text-xs text-gray-600">
              Architecture: {project.architecture.join(" → ")}
            </p>
            <ul className="ml-2 list-inside list-disc space-y-2 text-gray-800">
              {project.highlights.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </article>
    );
  }

  if (fileId === "skills.md") {
    return (
      <article className="mx-auto max-w-3xl px-6 py-7 font-sans text-gray-800 sm:px-8 sm:py-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          🛠️ Technical Skills
        </h1>

        {SKILL_CATEGORIES.map((category) => (
          <section key={category.id} className="mb-6">
            <h2 className="mt-6 mb-2 text-2xl font-bold text-black">
              {category.title}
            </h2>
            <p className="mb-3 text-sm text-gray-500">{category.subtitle}</p>
            <p className="text-base leading-relaxed text-gray-800">
              {category.items.map((item, idx) => (
                <React.Fragment key={item}>
                  <strong className="font-semibold text-black">{item}</strong>
                  {idx < category.items.length - 1 ? ", " : ""}
                </React.Fragment>
              ))}
            </p>
          </section>
        ))}
      </article>
    );
  }

  if (fileId === "education.md") {
    return (
      <article className="mx-auto max-w-3xl px-6 py-7 font-sans text-gray-800 sm:px-8 sm:py-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-black sm:text-4xl">
          🎒 Education
        </h1>

        <h2 className="mt-4 mb-2 text-2xl font-bold text-black sm:text-3xl">
          {PROFILE.college}
        </h2>
        <p className="mb-4 text-base leading-relaxed text-gray-800">
          <em className="italic text-gray-700">{PROFILE.degree}</em>
          <span className="mx-2 text-gray-400">|</span>
          <span>{PROFILE.period}</span>
          <span className="mx-2 text-gray-400">|</span>
          <span>{PROFILE.location}</span>
        </p>

        <h3 className="mt-6 mb-3 text-xl font-bold text-black">
          Relevant Coursework
        </h3>
        <ul className="ml-2 list-inside list-disc space-y-2 text-gray-800">
          {PROFILE.coursework.map((course) => (
            <li key={course} className="leading-relaxed">
              <strong className="font-semibold text-black">{course}</strong>
            </li>
          ))}
        </ul>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-7 font-sans text-gray-800 sm:px-8 sm:py-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-black sm:text-4xl">
        🏆 Hackathons
      </h1>

      <h2 className="mt-4 mb-2 text-2xl font-bold text-black sm:text-3xl">
        Hack Devengers 2.0 (2026)
      </h2>
      <p className="mb-4 text-base leading-relaxed text-gray-800">
        <em className="italic text-gray-700">24-Hour Hackathon · ParkX</em>
      </p>
      <ul className="ml-2 list-inside list-disc space-y-2 text-gray-800">
        <li className="leading-relaxed">
          Participated with <strong className="font-semibold text-black">ParkX</strong> — a real-time smart parking marketplace built with{" "}
          <strong className="font-semibold text-black">Next.js 14</strong>,{" "}
          <strong className="font-semibold text-black">TypeScript</strong>,{" "}
          <strong className="font-semibold text-black">FastAPI</strong>,{" "}
          <strong className="font-semibold text-black">PostgreSQL + PostGIS</strong>,{" "}
          <strong className="font-semibold text-black">Redis</strong>, and{" "}
          <strong className="font-semibold text-black">Celery</strong>.
        </li>
        <li className="leading-relaxed">
          Delivered rapid product prototyping, geospatial system design, Razorpay payments, and an AI operations assistant under a tight{" "}
          <strong className="font-semibold text-black">24-hour sprint</strong>.
        </li>
      </ul>
    </article>
  );
}
