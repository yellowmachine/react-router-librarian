import { type RouteConfig, index, route } from "@react-router/dev/routes";

const storyRoutes: RouteConfig = import.meta.env.DEV
  ? [
      route("stories", "stories/index.tsx"),
      route("stories/:componentName", "stories/story.tsx"),
    ]
  : [];

export default [
  index("routes/home.tsx"),
  ...storyRoutes,
] satisfies RouteConfig;
