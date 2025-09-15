# Exclusive Clubhouse

An exclusive clubhouse where your members can write anonymous posts. Inside the clubhouse, members can see who the author of a post is, but outside they can only see the story and wonder who wrote it.


## Roadmap

### MVP

  - [x] 
  - [x] 
  - [x] 

### Version 2
  - [x] Use external database.
  - [x] Deploy online.
  - [x] Add page styling.

## Tasks

  - [/] Set up initial packages, readme, and project plan.
  - [/] Draft database tables.
    - [-] isMember should be granted after entering secret pass code.
    - [-] isAdmin (optional) can be granted on sign-up, or another secret pass code, or manually editing the database.
  - [/] Create database tables.
  - [/] Create database scripts.
  - [/] Draft GET and POST routes.
    - [/] Create sign-up form. (GET/POST)
    - [/] Create log-in form. (GET/POST)
    - [/] Create new-message form. (GET/POST)
  - [/] Create routes. (Use res.send() as placeholder.)
  - [/] Create sign-up form.
  - [-] Add controller and create query functions for 
    - GET requests
      - [/] Message Board
    - POST requests
      - [/] Register User
        - [/] Use `bcrypt` to secure passwords.
      - [x] Login User
      - [x] New Message
      - [x] Join Member
      - [x] Grant Admin
      - [x] Delete Message
  - [/] Use `bcrypt` to secure passwords.
  - [-] Update views for message board.
    - [x] Get all messages and view.
    - [x] Anonymize author and hide date for non-members.
    - [x] Show author and date for members.
  - [3] Add custom validator to confirm password field.
  - [4] Membership should be granted after entering secret pass code.
  - [x] Membership is not needed to create messages.
  - [/] Create log-in form.
  - [/] Create new-message form.
  - [/] Create new-message button/link that leads to the form.
  - [x] Add authentication.
  - [7] Message author and date must be hidden from non-members.
  - [8] isAdmin can be granted on sign-up, or another secret pass code, or manually editing the database.
  - [9] Admin can see delete message button.
  - [9] Admin can delete messages.
  - [x] Create views.
  - [x] Create controllers.
  - [x] Add page not found route (404).
  - [x] Add basic error handler (500).
  - [x] Add server-side validation.
  - [?] Create object for mock data.

## Finished Tasks

