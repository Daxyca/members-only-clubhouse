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

## Finished Tasks

  - [/] Set up initial packages, readme, and project plan.
  - [/] Draft database tables.
  - [/] Create database tables.
  - [/] Create database scripts.
  - [/] Draft GET and POST routes.
    - [/] Create sign-up form. (GET/POST)
    - [/] Create log-in form. (GET/POST)
    - [/] Create new-message form. (GET/POST)
  - [/] Create routes. (Use res.send() as placeholder.)
  - [/] Create sign-up form.
  - [/] Add custom validator to confirm password field.
  - [/] Use `bcrypt` to secure passwords.
  - [/] Membership is not needed to create messages.
  - [/] Create log-in form.
  - [/] Create new-message form.
  - [/] Create new-message button/link that leads to the form.
  - [/] Add authentication.
  - [/] Membership should be granted after entering secret pass code.
  - [/] isAdmin can be granted on sign-up, or another secret pass code, or manually editing the database.

## Pending

  - [-] Add controller and create query functions for 
    - GET requests
      - [/] Message Board
    - POST requests
      - [/] Register User
        - [/] Use `bcrypt` to secure passwords.
      - [/] Login User
      - [/] New Message
      - [/] Join Member
      - [/] Grant Admin
      - [x] Delete Message
  - [-] Update views for message board.
    - [/] Get all messages and view.
    - [x] Show author and date.
    - [x] Anonymize author and hide date for non-members.
    - [x] Show author and date for members.
  - [7] Message author and date must be hidden from non-members.
  - [9] Admin can see delete message button.
  - [9] Admin can delete messages.
  - [x] Create views.
  - [x] Create controllers.
  - [x] Add page not found route (404).
  - [x] Add basic error handler (500).
  - [x] Add server-side validation.
  - [?] Create object for mock data.
