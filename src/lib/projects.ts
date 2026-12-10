export type Project = {
  name: string;
  kind: string;
  year: string;
  summary: string;
  description: string;
  tags: string[];
  /** Absolute URL or /public path to a screenshot of the project. */
  image?: string;
  /** Live site or case-study link. */
  url?: string;
};

// Add real projects here. The Work section shows an empty state until this list has items.
export const projects: Project[] = [];
