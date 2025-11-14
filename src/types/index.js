/**
 * @typedef {Object} Post
 * @property {string} id
 * @property {string} title
 * @property {string} content
 * @property {string=} cover_url
 * @property {string=} author_id
 * @property {string=} published_at
 */

/**
 * @typedef {Object} Comment
 * @property {string} id
 * @property {string} post_id
 * @property {string} author_name
 * @property {string} body
 * @property {string=} created_at
 */

/**
 * @typedef {Object} Profile
 * @property {string} id
 * @property {string} display_name
 * @property {string=} bio
 * @property {string=} avatar_url
 */

export {}

