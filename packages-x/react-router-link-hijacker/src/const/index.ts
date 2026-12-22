/**
 * 仅作用于非 a 标签，以避免 a 标签不可嵌套的问题
 */
export const DATA_ROUTE_PATH = 'data-route-path';
/**
 * 仅作用于 a 标签，强制非路由，将降级为普通链接
 */
export const DATA_ROUTE_NOT = 'data-route-not';
/**
 * 使用路由替换，不添加历史记录
 */
export const DATA_ROUTE_REPLACE = 'data-route-replace';
