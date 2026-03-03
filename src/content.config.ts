// Content collections are not used — JSON files are imported directly as modules.
// This file exists to suppress Astro's auto-collection deprecation warnings.
import { defineCollection } from "astro:content";

export const collections = {};
