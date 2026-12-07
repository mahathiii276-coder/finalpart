import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, recipes } from "../../recipes";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

export default async function RecipePage({ params }) {
  const { id } = await params;
  const recipe = getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="detail-page">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Supperclub home">
          supperclub<span>.</span>
        </Link>
        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/#recipes">The recipe box</Link>
          <Link href="/#about">Our kind of cooking</Link>
        </nav>
        <Link className="header-note" href="/#recipes">
          Back to recipes <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <div className="detail-breadcrumb">
        <Link href="/">Home</Link><span>/</span><span>{recipe.category}</span>
      </div>
      <section className="detail-hero">
        <div className="detail-copy">
          <p className="eyebrow"><span /> {recipe.category} · {recipe.difficulty}</p>
          <h1>{recipe.title}<span>.</span></h1>
          <p className="detail-description">{recipe.description}</p>
          <div className="detail-facts">
            <div><span>READY IN</span><strong>{recipe.time} min</strong></div>
            <div><span>MAKES</span><strong>{recipe.servings} servings</strong></div>
            <div><span>EFFORT</span><strong>{recipe.difficulty}</strong></div>
          </div>
        </div>
        <div className="detail-image-wrap">
          <Image
            className="detail-image"
            src={recipe.image}
            alt={recipe.imageAlt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className="recipe-method">
        <div className="ingredients-panel">
          <p className="eyebrow">First, gather</p>
          <h2>What you’ll need<span>.</span></h2>
          <p className="serving-note">A short list for {recipe.servings} servings</p>
          <ul className="ingredient-list">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}><span aria-hidden="true">＋</span>{ingredient}</li>
            ))}
          </ul>
        </div>
        <div className="method-panel">
          <p className="eyebrow">Then, take it easy</p>
          <h2>Let’s make it<span>.</span></h2>
          <ol className="method-list">
            {recipe.steps.map((step, index) => (
              <li key={step}>
                <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
          <Link className="button button-dark detail-back" href="/#recipes">
            <span aria-hidden="true">←</span> Find another recipe
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="wordmark" href="/">supperclub<span>.</span></Link>
        <span>A little inspiration for the everyday table.</span>
        <span>© Supperclub</span>
      </footer>
    </main>
  );
}
