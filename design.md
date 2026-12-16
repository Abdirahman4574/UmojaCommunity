# Umoja Community — Core Design Document

## 1. User Stories

1. As a visitor, I want to view the list of communities so that I can discover groups that match my interests.
2. As a visitor, I want to search communities by name so that I can quickly find a specific group.
3. As a visitor, I want to view a community's details so that I can understand its purpose before joining.
4. As a registered member, I want to join a community so that I can participate in its activities.
5. As a member, I want to leave a community so that my memberships reflect my current interests.
6. As a member, I want to create posts in a community so that I can share updates and start discussions.
7. As a member, I want to view upcoming community events so that I can plan my participation.
8. As an administrator, I want to create, update, and remove communities so that community information remains accurate.
9. As an administrator, I want to manage members and community content so that the platform remains safe and useful.

## 2. Roles

The platform has two primary role levels:

- **Admin** — manages the platform and community spaces. An admin can create, edit, and delete communities; moderate posts and events; and manage membership when necessary.
- **Member** — a registered platform user. A member can browse and search communities, join or leave communities, create posts, and participate in events.

Visitors can browse public community information without being treated as a registered role. Authentication and authorization will be added in a later implementation phase.

## 3. Entities

The core domain is represented by five entities:

### User
- `id`: string — unique user identifier
- `name`: string — user's display name
- `email`: string — unique email address
- `passwordHash`: string — securely hashed password (never store a plain-text password)
- `role`: `Admin | Member`
- `createdAt`: Date — account creation timestamp

### Community
- `id`: string — unique community identifier
- `name`: string — community name
- `description`: string — purpose and summary
- `type`: string — category, such as `interest`, `location`, or `support`
- `createdAt`: Date — creation timestamp

### Membership
- `id`: string — unique membership identifier
- `userId`: string — reference to a User
- `communityId`: string — reference to a Community
- `joinedAt`: Date — date the user joined
- `status`: `active | left`

### Post
- `id`: string — unique post identifier
- `communityId`: string — reference to a Community
- `authorId`: string — reference to a User
- `content`: string — post text
- `createdAt`: Date — publication timestamp

### Event
- `id`: string — unique event identifier
- `communityId`: string — reference to a Community
- `title`: string — event title
- `description`: string — event details
- `startsAt`: Date — event start date and time
- `createdBy`: string — reference to the creating User

Relationships:
- A User can have many Membership records.
- A Community can have many Membership records, Posts, and Events.
- Each Post belongs to one Community and has one author.
- Each Event belongs to one Community and is created by one User.

## 4. API

All routes are served under the global `/api` prefix.

| Method | Endpoint | Purpose | Expected response |
|---|---|---|---|
| GET | `/api/communities` | List communities | `200 OK` with an array |
| GET | `/api/communities?search={name}` | Search community names | `200 OK` with matching array |
| GET | `/api/communities/:id` | Get a community by ID | `200 OK`, or `404 Not Found` |
| POST | `/api/communities` | Create a community | `201 Created` with the new community |
| POST | `/api/communities/:id/members` | Join a community (planned) | `201 Created` |
| DELETE | `/api/communities/:id/members/me` | Leave a community (planned) | `204 No Content` |
| GET | `/api/communities/:id/posts` | List community posts (planned) | `200 OK` |
| POST | `/api/communities/:id/posts` | Create a post (planned) | `201 Created` |
| GET | `/api/communities/:id/events` | List community events (planned) | `200 OK` |
| POST | `/api/communities/:id/events` | Create an event (planned) | `201 Created` |

The Week 1 implementation delivers the first four community endpoints. The remaining routes are included as part of the intended core design and will be implemented in later modules.
