import { FC } from 'react';
import Head from 'next/head';
import {
  Typography,
  Paper,
  Card,
  CardContent,
  Grid,
  Box,
  Avatar,
  CardMedia,
  CardHeader,
  CardActions,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Button,
  IconButton,
} from '@mui/material';
import { GetServerSidePropsContext } from 'next';
import PublicIcon from '@mui/icons-material/Public';
import FeaturedPlayListIcon from '@mui/icons-material/FeaturedPlayList';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import BuildIcon from '@mui/icons-material/Build';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import CommentIcon from '@mui/icons-material/Comment';
import ShareIcon from '@mui/icons-material/Share';

const posts = [
  {
    id: 1,
    author: 'Alex Johnson',
    avatar: 'A',
    date: 'October 12, 2023',
    title: 'Exploring the Future of Web Development',
    image: 'https://placehold.co/800x450/2196f3/ffffff?text=Web+Development',
    content: 'Web development continues to evolve at a rapid pace. New frameworks and tools are emerging every year, changing how we build applications for the internet.',
    likes: 24,
    comments: [
      { id: 1, author: 'Maria Garcia', avatar: 'M', content: 'Great insights! I particularly enjoyed your analysis of current trends.', date: '2 days ago' },
      { id: 2, author: 'James Wilson', avatar: 'J', content: 'I wonder how these changes will affect backend development as well.', date: '1 day ago' }
    ]
  },
  {
    id: 2,
    author: 'Sophia Chen',
    avatar: 'S',
    date: 'September 28, 2023',
    title: 'The Rise of AI in Modern Applications',
    image: 'https://placehold.co/800x450/9c27b0/ffffff?text=AI+Technology',
    content: 'Artificial intelligence is no longer just a buzzword. It\'s becoming an integral part of many applications we use daily, from recommendation systems to automated customer service.',
    likes: 42,
    comments: [
      { id: 1, author: 'David Kim', avatar: 'D', content: 'I\'ve been experimenting with some AI APIs in my projects. The results are impressive!', date: '5 days ago' },
      { id: 2, author: 'Emma Thompson', avatar: 'E', content: 'Do you think there are ethical concerns we should be addressing?', date: '3 days ago' },
      { id: 3, author: 'Mike Robinson', avatar: 'M', content: 'I\'d love to see a follow-up post about practical implementation examples.', date: '1 day ago' }
    ]
  }
];

export const getServerSideProps = async (context: GetServerSidePropsContext) => {
  const theme = context.req.cookies.theme || 'light';

  return {
    props: {
      theme: theme,
    },
  };
};

const Home: FC<{ theme: string }> = ({ theme }) => {
  console.log('Текущая тема:', theme);

  return (
    <>
      <Head>
        <title>Public Page - Next.js App</title>
        <meta name="description" content="Main public page of the Next.js application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <PublicIcon color="primary" sx={{ fontSize: 40, mr: 2 }} />
          <Typography variant="h3" component="h1" gutterBottom sx={{ mb: 0 }}>
            Welcome to the Main Public Page
          </Typography>
        </Box>
        <Typography variant="h5" color="text.secondary" paragraph>
          This is a main public page, which can be observable by anyone.
        </Typography>
      </Paper>

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <FeaturedPlayListIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h5" component="div">
                  Feature One
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary">
                A brief description of the first feature available to the public.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <EmojiObjectsIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h5" component="div">
                  Feature Two
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary">
                A brief description of the second feature available to the public.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <BuildIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h5" component="div">
                  Feature Three
                </Typography>
              </Box>
              <Typography variant="body1" color="text.secondary">
                A brief description of the third feature available to the public.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 8, mb: 4, mx: 'auto', maxWidth: '850px' }}>
        <Typography variant="h4" component="h2" sx={{ mb: 4 }}>
          Latest Community Posts
        </Typography>

        <Grid container spacing={4}>
          {posts.map(post => (
            <Grid item xs={12} key={post.id}>
              <Card sx={{ mb: 4 }}>
                <CardHeader
                  avatar={
                    <Avatar sx={{ bgcolor: 'primary.main' }}>{post.avatar}</Avatar>
                  }
                  title={post.author}
                  subheader={post.date}
                />
                <CardMedia
                  component="img"
                  height="250"
                  image={post.image}
                  alt={post.title}
                />
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    {post.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    {post.content}
                  </Typography>
                </CardContent>
                <CardActions disableSpacing>
                  <IconButton aria-label="add to favorites">
                    <ThumbUpIcon />
                  </IconButton>
                  <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
                    {post.likes}
                  </Typography>
                  <IconButton aria-label="comment">
                    <CommentIcon />
                  </IconButton>
                  <Typography variant="body2" color="text.secondary" sx={{ mr: 2 }}>
                    {post.comments.length}
                  </Typography>
                  <IconButton aria-label="share">
                    <ShareIcon />
                  </IconButton>
                </CardActions>

                <Divider />

                <Box sx={{ p: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    Comments
                  </Typography>
                  <List>
                    {post.comments.map(comment => (
                      <ListItem alignItems="flex-start" key={comment.id}>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'secondary.main' }}>{comment.avatar}</Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                              <Typography variant="subtitle1">
                                {comment.author}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {comment.date}
                              </Typography>
                            </Box>
                          }
                          secondary={comment.content}
                        />
                      </ListItem>
                    ))}
                  </List>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                    <Button variant="outlined" size="small">
                      View All Comments
                    </Button>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box component="footer" sx={{ py: 3, textAlign: 'center', borderTop: 1, borderColor: 'divider' }}>
        <Typography variant="body2" color="text.secondary">
          {new Date().getFullYear()} Next.js Public Application
        </Typography>
      </Box>
    </>
  );
};

export default Home;
