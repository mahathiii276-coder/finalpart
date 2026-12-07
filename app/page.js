"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { recipes } from "./recipes";

const filters = ["Everything", "Breakfast", "Lunch", "Dinner", "Something sweet"];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Everything");

  const visibleRecipes = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesFilter =
        activeFilter === "Everything" || recipe.category === activeFilter;
      const searchableText = [
        recipe.title,
        recipe.description,
        recipe.category,
        ...recipe.ingredients
      ]
        .join(" ")
        .toLowerCase();

      return matchesFilter && searchableText.includes(searchTerm);
    });
  }, [activeFilter, query]);

  return (
    <main>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Supperclub home">
          supperclub<span>.</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <a href="#recipes">The recipe box</a>
          <a href="#about">Our kind of cooking</a>
        </nav>
        <a className="header-note" href="#recipes">
          Made for real life <span aria-hidden="true">↘</span>
        </a>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A little inspiration for your table</p>
          <h1>Good food,<br />no grand plan.</h1>
          <p className="hero-description">
            Recipes for the days you want something lovely, without making a
            whole thing of it.
          </p>
          <a className="button button-dark" href="#recipes">
            Find your next favorite <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-footnote">
            <span className="tiny-sun" aria-hidden="true">✳</span>
            <span>Gather something good.</span>
          </div>
        </div>
        <div className="hero-image-wrap">
          <Image
            className="hero-image"
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1800&q=90"
            alt="A table filled with a relaxed, colorful meal"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 55vw"
          />
          <div className="image-caption">
            <span>THE EVERYDAY TABLE</span>
            <span>Good things, shared often.</span>
          </div>
          <div className="hero-sticker" aria-label="Cook, eat, repeat">
            <span>COOK</span><span className="sticker-star">✳</span><span>EAT</span><span className="sticker-star">✳</span><span>REPEAT</span>
          </div>
        </div>
      </section>

      <section className="recipe-section" id="recipes">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A good place to start</p>
            <h2>The recipe box<span>.</span></h2>
          </div>
          <p className="section-intro">
            Considered, comforting, and very happy to meet whatever is in your
            fridge.
          </p>
        </div>

        <div className="recipe-controls">
          <div className="filter-list" role="group" aria-label="Filter recipes">
            {filters.map((filter) => (
              <button
                className={`filter-button${activeFilter === filter ? " is-active" : ""}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
                type="button"
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <label className="search-field">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <span className="visually-hidden">Search recipes or ingredients</span>
            <input
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a recipe or ingredient"
              type="search"
              value={query}
            />
            <span className="search-shortcut" aria-hidden="true">↵</span>
          </label>
        </div>

        <div className="recipe-grid" aria-live="polite">
          {visibleRecipes.map((recipe, index) => (
            <article className="recipe-card" key={recipe.id}>
              <Link
                className="recipe-image-link"
                href={`/recipe/${recipe.id}`}
                aria-label={`View ${recipe.title}`}
              >
                <div className="recipe-image-wrap">
                  <Image
                    className="recipe-image"
                    src={recipe.image}
                    alt={recipe.imageAlt}
                    fill
                    sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  />
                  <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="image-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
              <div className="recipe-card-copy">
                <div className="card-meta">
                  <span>{recipe.category}</span>
                  <span>{recipe.time} min</span>
                </div>
                <h3><Link href={`/recipe/${recipe.id}`}>{recipe.title}</Link></h3>
                <p>{recipe.description}</p>
              </div>
            </article>
          ))}
        </div>

        {visibleRecipes.length === 0 && (
          <div className="empty-state">
            <span aria-hidden="true">✳</span>
            <h3>Nothing simmering just yet.</h3>
            <p>Try another ingredient or choose a different filter.</p>
          </div>
        )}
      </section>

      <section className="about-strip" id="about">
        <span className="about-mark" aria-hidden="true">s.</span>
        <p>Less fuss, more feeling.<br /><em>That’s our kind of cooking.</em></p>
        <a href="#recipes">Back to the good stuff <span aria-hidden="true">↑</span></a>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" href="/">supperclub<span>.</span></Link>
        <span>A little inspiration for the everyday table.</span>
        <span>© Supperclub</span>
      </footer>
    </main>
  );
}
