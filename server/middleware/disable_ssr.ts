import { H3Event } from 'h3';



export default defineEventHandler((event: H3Event) => {

  const { no_ssr } = getQuery(event);
  if (no_ssr) {
    event.context.nuxt ||= {};
    event.context.nuxt.noSSR = true;
  };
});