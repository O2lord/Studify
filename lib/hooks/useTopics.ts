'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type TopicCategory = {
  id: string;
  category_name: string;
  description: string | null;
  color: string;
  created_at: string;
};

export type Topic = {
  id: string;
  category_id: string;
  topic_title: string;
  specialty: 'Medicine' | 'Surgery' | 'Both';
  level: 'M1' | 'M2S2' | 'M3' | 'S3' | 'All' | null;
  description: string | null;
  created_at: string;
};

export type TopicWithCategory = Topic & {
  category: TopicCategory;
};

export function useTopics() {
  const [categories, setCategories] = useState<TopicCategory[]>([]);
  const [topics, setTopics] = useState<TopicWithCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchTopics = useCallback(async (filters?: {
    specialty?: 'Medicine' | 'Surgery' | 'Both';
    level?: string;
    categoryId?: string;
    searchTerm?: string;
  }) => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('topic_categories')
        .select('*')
        .order('category_name', { ascending: true });

      if (categoriesError) throw categoriesError;
      setCategories(categoriesData || []);

      // Build query for topics
      let query = supabase
        .from('topics')
        .select(`
          *,
          category:topic_categories(*)
        `);

      // Apply filters
      if (filters?.specialty) {
        query = query.or(`specialty.eq.${filters.specialty},specialty.eq.Both`);
      }

      if (filters?.level) {
        query = query.or(`level.eq.${filters.level},level.eq.All`);
      }

      if (filters?.categoryId) {
        query = query.eq('category_id', filters.categoryId);
      }

      if (filters?.searchTerm) {
        query = query.ilike('topic_title', `%${filters.searchTerm}%`);
      }

      query = query.order('topic_title', { ascending: true });

      const { data: topicsData, error: topicsError } = await query;

      if (topicsError) throw topicsError;
      setTopics(topicsData || []);
    } catch (err) {
      console.error('Error fetching topics:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch topics');
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchTopics();
  }, [fetchTopics]);

  return {
    categories,
    topics,
    loading,
    error,
    refetch: fetchTopics,
  };
}