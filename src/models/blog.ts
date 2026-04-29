import { useState } from 'react';
import { BlogPost, BlogTag, initialPosts, initialTags } from '@/mock/blogData';

const POSTS_KEY = 'blog_posts';
const TAGS_KEY = 'blog_tags';

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const saveToStorage = <T,>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export default () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [tags, setTags] = useState<BlogTag[]>([]);

  const initializeBlog = () => {
    const storedPosts = loadFromStorage<BlogPost[]>(POSTS_KEY, initialPosts);
    const storedTags = loadFromStorage<BlogTag[]>(TAGS_KEY, initialTags);
    setPosts(storedPosts);
    setTags(storedTags);
    saveToStorage(POSTS_KEY, storedPosts);
    saveToStorage(TAGS_KEY, storedTags);
  };

  const savePosts = (nextPosts: BlogPost[]) => {
    setPosts(nextPosts);
    saveToStorage(POSTS_KEY, nextPosts);
  };

  const saveTags = (nextTags: BlogTag[]) => {
    setTags(nextTags);
    saveToStorage(TAGS_KEY, nextTags);
  };

  const addPost = (post: BlogPost) => {
    savePosts([post, ...posts]);
  };

  const updatePost = (post: BlogPost) => {
    savePosts(posts.map((item) => (item.id === post.id ? post : item)));
  };

  const deletePost = (postId: string) => {
    savePosts(posts.filter((item) => item.id !== postId));
  };

  const incrementPostView = (postId: string) => {
    const nextPosts = posts.map((item) => {
      if (item.id !== postId) return item;
      return { ...item, views: item.views + 1 };
    });
    savePosts(nextPosts);
  };

  const addTag = (tag: BlogTag) => {
    if (!tags.some((item) => item.name.toLowerCase() === tag.name.toLowerCase())) {
      saveTags([tag, ...tags]);
    }
  };

  const updateTag = (tag: BlogTag) => {
    const previous = tags.find((item) => item.id === tag.id);
    saveTags(tags.map((item) => (item.id === tag.id ? tag : item)));
    if (previous && previous.name !== tag.name) {
      savePosts(
        posts.map((post) => ({
          ...post,
          tags: post.tags.map((tagName) => (tagName === previous.name ? tag.name : tagName)),
        })),
      );
    }
  };

  const deleteTag = (tagId: string) => {
    const deleted = tags.find((item) => item.id === tagId);
    saveTags(tags.filter((item) => item.id !== tagId));
    if (deleted) {
      savePosts(
        posts.map((post) => ({
          ...post,
          tags: post.tags.filter((tagName) => tagName !== deleted.name),
        })),
      );
    }
  };

  return {
    posts,
    tags,
    initializeBlog,
    addPost,
    updatePost,
    deletePost,
    incrementPostView,
    addTag,
    updateTag,
    deleteTag,
  };
};
