import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Review {
    comment: string;
    rating: bigint;
    reviewee: Principal;
    reviewer: Principal;
}
export interface Skill {
    name: string;
    level: SkillLevel;
    category: SkillCategory;
}
export interface Message {
    content: string;
    recipient: Principal;
    sender: Principal;
    timestamp: bigint;
}
export interface Match {
    matchType: MatchType;
    skillsOffered: Array<Skill>;
    skillsRequested: Array<Skill>;
    matchPercentage: bigint;
    user1: Principal;
    user2: Principal;
}
export interface UserProfile {
    bio: string;
    displayName: string;
    isPremium: boolean;
    profilePhoto?: string;
    trustScore: bigint;
    isOnline: boolean;
    location: string;
}
export enum MatchType {
    directRequest = "directRequest",
    buddyMatch = "buddyMatch",
    requestMatch = "requestMatch",
    offerMatch = "offerMatch"
}
export enum SkillCategory {
    music = "music",
    tech = "tech",
    design = "design",
    language = "language",
    business = "business",
    fitness = "fitness"
}
export enum SkillLevel {
    intermediate = "intermediate",
    beginner = "beginner",
    expert = "expert"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addReview(reviewee: Principal, rating: bigint, comment: string): Promise<void>;
    addSkillOffered(skill: Skill): Promise<void>;
    addSkillRequested(skill: Skill): Promise<void>;
    adminDeleteUser(user: Principal): Promise<void>;
    adminGetAllUsers(): Promise<Array<Principal>>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    blockUser(user: Principal): Promise<void>;
    calculateMatch(user: Principal): Promise<bigint>;
    createUserProfile(displayName: string, bio: string, location: string): Promise<void>;
    exploreSkills(category: SkillCategory, level: SkillLevel): Promise<Array<Principal>>;
    filterByLocationAndModality(location: string, isOnline: boolean): Promise<Array<Principal>>;
    getActiveTrades(): Promise<Array<[Principal, Array<Skill>, Array<Skill>]>>;
    getBuddyStats(user1: Principal, user2: Principal): Promise<bigint>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getConversation(user: Principal, other: Principal): Promise<Array<Message>>;
    getMatch(user1: Principal, user2: Principal): Promise<Match>;
    getMessages(): Promise<Array<Message>>;
    getOfferedSkills(): Promise<Array<Skill>>;
    getRequestedSkills(): Promise<Array<Skill>>;
    getReviews(fromAccount: Principal): Promise<Array<Review>>;
    getTrustScore(): Promise<bigint>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isBlocked(user1: Principal, user2: Principal): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isPremium(): Promise<boolean>;
    recordConnection(user1: Principal, user2: Principal): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveMatch(user: Principal, matchType: MatchType): Promise<Match>;
    searchSkillsByName(searchTerm: string): Promise<Array<Principal>>;
    sendMessage(recipient: Principal, content: string): Promise<void>;
    updateProfilePhoto(photoBlobIdentifier: string): Promise<void>;
    upgradeToPremium(): Promise<void>;
}
