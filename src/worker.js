// 统一入口策略：http → https、www → 根域，其余请求交给 ./dist 静态资源
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isWww = url.hostname.startsWith('www.');

    if (url.protocol === 'http:' || isWww) {
      const target = new URL(request.url);
      target.protocol = 'https:';
      if (isWww) target.hostname = target.hostname.slice(4);
      return Response.redirect(target.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
