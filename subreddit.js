const express = require('express');
const { auth } = require('../utils/middleware');
const {
  getSubreddits,
  getSubredditPosts,
  getTopSubreddits,
  createNewSubreddit,
  editSubDescription,
  subscribeToSubreddit,
} = require('../controllers/subreddit');

const router = express.Router();

router.get('/', getSubreddits);
router.get('/top10', getTopSubreddits);
router.post('/', auth, createNewSubreddit); // auth middleware ensures req.user exists
router.patch('/:id', auth, editSubDescription);
router.post('/:id/subscribe', auth, subscribeToSubreddit);
router.get('/r/:subredditName', getSubredditPosts);

module.exports = router;
