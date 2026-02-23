import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { Principal } from '@dfinity/principal';
import type { UserProfile, Skill, SkillCategory, SkillLevel, Message, Review, MatchType } from '../backend';

// User Profile Hooks
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetUserProfile(userId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<UserProfile | null>({
    queryKey: ['userProfile', userId],
    queryFn: async () => {
      if (!actor) return null;
      const principal = Principal.fromText(userId);
      return actor.getUserProfile(principal);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      await actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useUpdateProfilePhoto() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (photoUrl: string) => {
      if (!actor) throw new Error('Actor not available');
      await actor.updateProfilePhoto(photoUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Skill Management Hooks
export function useGetOfferedSkills() {
  const { actor, isFetching } = useActor();

  return useQuery<Skill[]>({
    queryKey: ['offeredSkills'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOfferedSkills();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRequestedSkills() {
  const { actor, isFetching } = useActor();

  return useQuery<Skill[]>({
    queryKey: ['requestedSkills'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRequestedSkills();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSkillOffered() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skill: Skill) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addSkillOffered(skill);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offeredSkills'] });
    },
  });
}

export function useAddSkillRequested() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (skill: Skill) => {
      if (!actor) throw new Error('Actor not available');
      await actor.addSkillRequested(skill);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['requestedSkills'] });
    },
  });
}

// Explore & Search Hooks
export function useSearchSkillsByName(searchTerm: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Principal[]>({
    queryKey: ['searchSkills', searchTerm],
    queryFn: async () => {
      if (!actor || !searchTerm) return [];
      return actor.searchSkillsByName(searchTerm);
    },
    enabled: !!actor && !isFetching && !!searchTerm,
  });
}

export function useExploreSkills(category?: SkillCategory, level?: SkillLevel) {
  const { actor, isFetching } = useActor();

  return useQuery<Principal[]>({
    queryKey: ['exploreSkills', category, level],
    queryFn: async () => {
      if (!actor || !category || !level) return [];
      return actor.exploreSkills(category, level);
    },
    enabled: !!actor && !isFetching && !!category && !!level,
  });
}

export function useFilterByLocationAndModality(location: string, isOnline: boolean) {
  const { actor, isFetching } = useActor();

  return useQuery<Principal[]>({
    queryKey: ['filterLocation', location, isOnline],
    queryFn: async () => {
      if (!actor || !location) return [];
      return actor.filterByLocationAndModality(location, isOnline);
    },
    enabled: !!actor && !isFetching && !!location,
  });
}

// Matching Hooks
export function useCalculateMatch(userId: string) {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      const principal = Principal.fromText(userId);
      return actor.calculateMatch(principal);
    },
  });
}

export function useRecordConnection() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ user1, user2 }: { user1: string; user2: string }) => {
      if (!actor) throw new Error('Actor not available');
      const principal1 = Principal.fromText(user1);
      const principal2 = Principal.fromText(user2);
      await actor.recordConnection(principal1, principal2);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activeTrades'] });
    },
  });
}

export function useGetActiveTrades() {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[Principal, Skill[], Skill[]]>>({
    queryKey: ['activeTrades'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveTrades();
    },
    enabled: !!actor && !isFetching,
  });
}

// Messaging Hooks
export function useSendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ recipient, content }: { recipient: string; content: string }) => {
      if (!actor) throw new Error('Actor not available');
      const recipientPrincipal = Principal.fromText(recipient);
      await actor.sendMessage(recipientPrincipal, content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}

export function useGetMessages() {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['messages'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMessages();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Poll every 5 seconds for new messages
  });
}

export function useGetConversation(userId: string, otherUserId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['conversation', userId, otherUserId],
    queryFn: async () => {
      if (!actor || !userId || !otherUserId) return [];
      const user = Principal.fromText(userId);
      const other = Principal.fromText(otherUserId);
      return actor.getConversation(user, other);
    },
    enabled: !!actor && !isFetching && !!userId && !!otherUserId,
    refetchInterval: 5000,
  });
}

// Review & Rating Hooks
export function useAddReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ reviewee, rating, comment }: { reviewee: string; rating: number; comment: string }) => {
      if (!actor) throw new Error('Actor not available');
      const revieweePrincipal = Principal.fromText(reviewee);
      await actor.addReview(revieweePrincipal, BigInt(rating), comment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      queryClient.invalidateQueries({ queryKey: ['trustScore'] });
    },
  });
}

export function useGetReviews(userId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews', userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      const principal = Principal.fromText(userId);
      return actor.getReviews(principal);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useGetTrustScore() {
  const { actor, isFetching } = useActor();

  return useQuery<bigint>({
    queryKey: ['trustScore'],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getTrustScore();
    },
    enabled: !!actor && !isFetching,
  });
}

// Premium Hooks
export function useUpgradeToPremium() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      await actor.upgradeToPremium();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      queryClient.invalidateQueries({ queryKey: ['isPremium'] });
    },
  });
}

export function useIsPremium() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isPremium'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isPremium();
    },
    enabled: !!actor && !isFetching,
  });
}
