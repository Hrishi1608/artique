// src/components/ProfileHeader.jsx
import React from 'react';

function ProfileHeader({ artist, isFollowing, onFollow }) {
  return (
    <div className="profile-header-insta">
      <img src={artist.avatarUrl} alt={artist.name} className="profile-avatar-insta" />
      <div className="profile-info-insta">
        <h2 className="profile-name-insta">{artist.name}</h2>
        <div className="profile-stats-insta">
          <div><strong>{artist.postsCount ?? 0}</strong> posts</div>
          <div><strong>{artist.followersCount ?? 0}</strong> followers</div>
          <div><strong>{artist.followingCount ?? 0}</strong> following</div>
        </div>
        <div className="profile-actions-insta">
          <button
            onClick={onFollow}
            className={`btn-follow ${isFollowing ? 'following' : ''}`}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
          <button className="btn-message">Message</button>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;