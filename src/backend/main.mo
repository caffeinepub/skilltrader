import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Authorization and Storage Mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Types
  public type UserProfile = {
    displayName : Text;
    bio : Text;
    profilePhoto : ?Text; // Persistent reference to blob
    location : Text;
    isOnline : Bool;
    trustScore : Nat;
    isPremium : Bool;
  };

  public type SkillLevel = {
    #beginner;
    #intermediate;
    #expert;
  };

  public type SkillCategory = {
    #tech;
    #design;
    #language;
    #music;
    #fitness;
    #business;
  };

  public type Skill = {
    name : Text;
    level : SkillLevel;
    category : SkillCategory;
  };

  public type MatchType = {
    #offerMatch;
    #requestMatch;
    #buddyMatch;
    #directRequest;
  };

  public type Match = {
    user1 : Principal;
    user2 : Principal;
    matchPercentage : Nat;
    skillsOffered : [Skill];
    skillsRequested : [Skill];
    matchType : MatchType;
  };

  public type Message = {
    sender : Principal;
    recipient : Principal;
    content : Text;
    timestamp : Int;
  };

  public type Review = {
    reviewer : Principal;
    reviewee : Principal;
    rating : Nat;
    comment : Text;
  };

  type ConnectionStatsKey = (Principal, Principal);
  let connectionStats = Map.empty<ConnectionStatsKey, Nat>();

  module Score {
    public func compare(a : Nat, b : Nat) : Order.Order {
      Nat.compare(b, a);
    };
  };

  module ConnectionStatsKey {
    public func compare(a : ConnectionStatsKey, b : ConnectionStatsKey) : Order.Order {
      switch (Principal.compare(a.0, b.0)) {
        case (#equal) { Principal.compare(a.1, b.1) };
        case (order) { order };
      };
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let offeredSkills = Map.empty<Principal, List.List<Skill>>();
  let requestedSkills = Map.empty<Principal, List.List<Skill>>();
  let matches = Map.empty<(Principal, Principal), Match>();
  let messages = Map.empty<Principal, List.List<Message>>();
  let reviews = Map.empty<Principal, List.List<Review>>();
  let skillToUsers = Map.empty<Text, List.List<Principal>>();
  let blockedUsers = Map.empty<Principal, Set.Set<Principal>>();
  let directRequests = Map.empty<(Principal, Principal), Match>();

  // Required Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // User Profile System
  public shared ({ caller }) func createUserProfile(displayName : Text, bio : Text, location : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };
    if (userProfiles.containsKey(caller)) {
      Runtime.trap("User already exists");
    };
    let profile : UserProfile = {
      displayName;
      bio;
      profilePhoto = null;
      location;
      isOnline = true;
      trustScore = 0;
      isPremium = false;
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func updateProfilePhoto(photoBlobIdentifier : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update profiles");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        let updatedProfile = { profile with profilePhoto = ?photoBlobIdentifier };
        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  // Skill Management
  public shared ({ caller }) func addSkillOffered(skill : Skill) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add skills");
    };
    updateAvailableSkills(skill);
    addSkillToUser(offeredSkills, caller, skill);
  };

  public shared ({ caller }) func addSkillRequested(skill : Skill) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add skills");
    };
    updateAvailableSkills(skill);
    addSkillToUser(requestedSkills, caller, skill);
  };

  public query ({ caller }) func getOfferedSkills() : async [Skill] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view skills");
    };
    skillsToArray(offeredSkills, caller);
  };

  public query ({ caller }) func getRequestedSkills() : async [Skill] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view skills");
    };
    skillsToArray(requestedSkills, caller);
  };

  // Smart Matching Engine
  public shared ({ caller }) func calculateMatch(user : Principal) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can calculate matches");
    };
    backendInternalMatch(caller, user, #offerMatch).matchPercentage;
  };

  public shared ({ caller }) func saveMatch(user : Principal, matchType : MatchType) : async Match {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save matches");
    };
    let match = backendInternalMatch(user, caller, matchType);
    matches.add((user, caller), match);
    match;
  };

  public query ({ caller }) func getMatch(user1 : Principal, user2 : Principal) : async Match {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view matches");
    };
    if (caller != user1 and caller != user2 and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own matches");
    };
    switch (matches.get((user1, user2))) {
      case (null) { Runtime.trap("Match does not exist") };
      case (?match) { match };
    };
  };

  // Messaging & Communication
  public shared ({ caller }) func sendMessage(recipient : Principal, content : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };
    if (not isActiveMatch(caller, recipient)) {
      Runtime.trap("No active match with recipient");
    };
    let message : Message = {
      sender = caller;
      recipient;
      content;
      timestamp = Time.now();
    };

    let existingMessages = messages.get(caller);
    let updatedMessages = switch (existingMessages) {
      case (null) { List.empty<Message>() };
      case (?msgList) { msgList };
    };

    updatedMessages.add(message);
    messages.add(caller, updatedMessages);
  };

  public query ({ caller }) func getMessages() : async [Message] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view messages");
    };
    messagesToArray(caller);
  };

  public query ({ caller }) func getConversation(user : Principal, other : Principal) : async [Message] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view conversations");
    };
    if (caller != user and caller != other and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own conversations");
    };
    messagesToArray(user);
  };

  // Reviews & Ratings
  public shared ({ caller }) func addReview(reviewee : Principal, rating : Nat, comment : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add reviews");
    };
    if (rating > 5) {
      Runtime.trap("Rating must be between 0 and 5");
    };
    let review : Review = {
      reviewer = caller;
      reviewee;
      rating;
      comment;
    };

    let currentReviews = switch (reviews.get(reviewee)) {
      case (null) { List.empty<Review>() };
      case (?revList) { revList };
    };

    currentReviews.add(review);
    reviews.add(reviewee, currentReviews);

    updateUserTrustScore(reviewee);
  };

  public query ({ caller }) func getReviews(fromAccount : Principal) : async [Review] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view reviews");
    };
    reviewsToArray(fromAccount);
  };

  public query ({ caller }) func getTrustScore() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view trust scores");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) { profile.trustScore };
    };
  };

  // Premium Subscription
  public shared ({ caller }) func upgradeToPremium() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upgrade to premium");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?profile) {
        let updatedProfile = { profile with isPremium = true };
        userProfiles.add(caller, updatedProfile);
      };
    };
  };

  public query ({ caller }) func isPremium() : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check premium status");
    };
    switch (userProfiles.get(caller)) {
      case (null) { return false };
      case (?profile) { profile.isPremium };
    };
  };

  // Explore Skills - Public for authenticated users
  public query ({ caller }) func exploreSkills(category : SkillCategory, level : SkillLevel) : async [Principal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can explore skills");
    };
    offeredSkills.entries().filter(
      func((account, skills)) {
        skills.values().any(
          func(s) {
            s.category == category and s.level == level;
          }
        );
      }
    ).map(
      func((account, _)) { account }
    ).toArray();
  };

  public query ({ caller }) func searchSkillsByName(searchTerm : Text) : async [Principal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can search skills");
    };
    skillToUsers.entries().filter(
      func((skill, users)) { skill.contains(#text searchTerm) }
    ).flatMap<((Text, List.List<Principal>)), Principal>(
      func((_, users)) { users.values().toArray().values() }
    ).toArray();
  };

  public query ({ caller }) func filterByLocationAndModality(location : Text, isOnline : Bool) : async [Principal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can filter by location");
    };
    userProfiles.entries().filter(
      func((_, profile)) { profile.location == location and profile.isOnline == isOnline }
    ).map(
      func((account, _)) { account }
    ).toArray();
  };

  // Matching Mechanics
  func backendInternalMatch(account1 : Principal, account2 : Principal, matchType : MatchType) : Match {
    let skillsOffered = switch (offeredSkills.get(account1)) {
      case (null) { List.empty<Skill>() };
      case (?skills) { skills };
    };

    let skillsRequested = switch (requestedSkills.get(account2)) {
      case (null) { List.empty<Skill>() };
      case (?skills) { skills };
    };

    let matchPercentage = calculateMatchingSkills(skillsOffered, skillsRequested);

    let match : Match = {
      user1 = account1;
      user2 = account2;
      matchPercentage;
      skillsOffered = skillsOffered.toArray();
      skillsRequested = skillsRequested.toArray();
      matchType;
    };

    match;
  };

  func addSkillToUser(map : Map.Map<Principal, List.List<Skill>>, account : Principal, skill : Skill) {
    let existingSkills = map.get(account);
    let updatedSkills = switch (existingSkills) {
      case (null) { List.empty<Skill>() };
      case (?skillsList) { skillsList };
    };

    updatedSkills.add(skill);
    map.add(account, updatedSkills);
  };

  func calculateMatchingSkills(skills1 : List.List<Skill>, skills2 : List.List<Skill>) : Nat {
    let filteredSkills = skills1.filter(
      func(s1) {
        skills2.values().any(
          func(s2) { s1.name == s2.name and s1.level == s2.level }
        );
      }
    );
    filteredSkills.size() * 10;
  };

  func skillsToArray(map : Map.Map<Principal, List.List<Skill>>, account : Principal) : [Skill] {
    switch (map.get(account)) {
      case (null) { [] };
      case (?skills) { skills.toArray() };
    };
  };

  func messagesToArray(account : Principal) : [Message] {
    switch (messages.get(account)) {
      case (null) { [] };
      case (?messages) { messages.toArray() };
    };
  };

  func reviewsToArray(account : Principal) : [Review] {
    switch (reviews.get(account)) {
      case (null) { [] };
      case (?revList) { revList.toArray() };
    };
  };

  func updateAvailableSkills(skill : Skill) {
    switch (skillToUsers.get(skill.name)) {
      case (null) {
        let newAccounts = List.empty<Principal>();
        skillToUsers.add(skill.name, newAccounts);
      };
      case (?accounts) {
        // Skill already exists, no changes needed
      };
    };
  };

  func updateUserTrustScore(account : Principal) {
    switch (reviews.get(account)) {
      case (null) { () };
      case (?reviewList) {
        if (reviewList.size() > 0) {
          let totalRating = reviewList.values().foldLeft(0, func(sum, review) { sum + review.rating });
          let averageRating = totalRating / reviewList.size();
          updateProfileTrustScore(account, averageRating);
        };
      };
    };
  };

  func updateProfileTrustScore(account : Principal, newScore : Nat) {
    switch (userProfiles.get(account)) {
      case (null) { () };
      case (?profile) {
        let updatedProfile = { profile with trustScore = newScore };
        userProfiles.add(account, updatedProfile);
      };
    };
  };

  func isActiveMatch(user1 : Principal, user2 : Principal) : Bool {
    matches.containsKey((user1, user2)) or matches.containsKey((user2, user1));
  };

  // Buddy System statistics
  public shared ({ caller }) func recordConnection(user1 : Principal, user2 : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can record connections");
    };
    // Verify caller is part of the connection
    if (caller != user1 and caller != user2) {
      Runtime.trap("Unauthorized: Can only record your own connections");
    };
    let key : ConnectionStatsKey = (user1, user2);
    let currentCount = switch (connectionStats.get(key)) {
      case (null) { 0 };
      case (?count) { count };
    };
    connectionStats.add(key, currentCount + 1);
  };

  public query ({ caller }) func getBuddyStats(user1 : Principal, user2 : Principal) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view buddy stats");
    };
    // Verify caller is part of the connection or is admin
    if (caller != user1 and caller != user2 and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own buddy stats");
    };
    0;
  };

  public query ({ caller }) func getActiveTrades() : async [(Principal, [Skill], [Skill])] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view active trades");
    };
    [(caller, [], [])];
  };

  // Blocking functionality
  public shared ({ caller }) func blockUser(user : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can block other users");
    };
    let blocked = switch (blockedUsers.get(caller)) {
      case (null) {
        let newBlocked = Set.empty<Principal>();
        blockedUsers.add(caller, newBlocked);
        newBlocked;
      };
      case (?users) { users };
    };
    blocked.add(user);
  };

  public query ({ caller }) func isBlocked(user1 : Principal, user2 : Principal) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can check block status");
    };
    // Verify caller is part of the relationship or is admin
    if (caller != user1 and caller != user2 and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only check your own block status");
    };
    false;
  };

  // Admin functions
  public shared ({ caller }) func adminDeleteUser(user : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete users");
    };
    userProfiles.remove(user);
    offeredSkills.remove(user);
    requestedSkills.remove(user);
    messages.remove(user);
    reviews.remove(user);
    blockedUsers.remove(user);
  };

  public query ({ caller }) func adminGetAllUsers() : async [Principal] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all users");
    };
    userProfiles.keys().toArray();
  };
};
