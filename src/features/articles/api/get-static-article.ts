import "server-only";

import { cache } from "react";

import articlesData from "../../../../public/mock-articles.json";

import { getArticle, parseArticles } from "./get-articles";

const getStaticArticles = cache(() => parseArticles(articlesData));

export const getStaticArticle = cache((slug: string | undefined) =>
  getArticle(getStaticArticles(), slug),
);
