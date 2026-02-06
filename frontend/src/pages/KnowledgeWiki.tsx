import { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  Tab,
  Tabs,
  Avatar,
  Stack,
  Divider,
  LinearProgress,
  MenuItem,
  Alert,
  AlertTitle,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  QuestionAnswer as QuestionIcon,
  ThumbUp as ThumbUpIcon,
  Chat as ChatIcon,
  CheckCircle as CheckCircleIcon,
  Visibility as VisibilityIcon,
  AccessTime as AccessTimeIcon,
  SmartToy as SmartToyIcon,
  Group as GroupIcon,
  Send as SendIcon,
} from '@mui/icons-material';
import { useQuery } from '@tanstack/react-query';
import { wikiApi } from '@/services/api';
import { Question, QuestionSummary, AIResponse, ExpertGroup } from '@/types/wiki';

const KnowledgeWiki = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [questionTab, setQuestionTab] = useState(0);
  const [askDialogOpen, setAskDialogOpen] = useState(false);

  // AI-related state
  const [aiQuestion, setAIQuestion] = useState('');
  const [aiAnswer, setAIAnswer] = useState<AIResponse | null>(null);
  const [isCheckingAI, setIsCheckingAI] = useState(false);
  const [showGroupSelection, setShowGroupSelection] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<ExpertGroup | null>(null);

  // Fetch questions
  const { data: questions, isLoading } = useQuery({
    queryKey: ['wiki-questions', selectedDomain, selectedTag],
    queryFn: () => {
      if (selectedDomain) {
        return wikiApi.getQuestionsByDomain(selectedDomain);
      } else if (selectedTag) {
        return wikiApi.getQuestionsByTag(selectedTag);
      } else {
        return wikiApi.getAllQuestions();
      }
    },
  });

  // Fetch all tags and domains
  const { data: tags } = useQuery({
    queryKey: ['wiki-tags'],
    queryFn: () => wikiApi.getAllTags(),
  });

  const { data: domains } = useQuery({
    queryKey: ['wiki-domains'],
    queryFn: () => wikiApi.getAllDomains(),
  });

  const { data: stats } = useQuery({
    queryKey: ['wiki-stats'],
    queryFn: () => wikiApi.getWikiStats(),
  });

  // Fetch groups
  const { data: groupsData } = useQuery({
    queryKey: ['wiki-groups'],
    queryFn: () => wikiApi.getGroups(),
    enabled: showGroupSelection,
  });

  // Fetch selected question details
  const { data: questionDetails } = useQuery({
    queryKey: ['wiki-question', selectedQuestion?.id],
    queryFn: () => wikiApi.getQuestionById(selectedQuestion!.id),
    enabled: !!selectedQuestion,
  });

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const results = await wikiApi.searchQuestions(searchQuery);
      return results;
    }
  };

  const handleQuestionClick = (question: QuestionSummary) => {
    setSelectedQuestion({
      id: question.id,
      title: question.title,
      author: question.author,
      authorEmail: '',
      domain: question.domain,
      tags: question.tags,
      votes: question.votes,
      answerCount: question.answerCount,
      viewCount: question.viewCount,
      isAnswered: question.isAnswered,
      status: question.status,
      createdAt: question.createdAt,
      updatedAt: question.updatedAt,
    } as Question);
    setQuestionTab(0);
  };

  const handleCloseDialog = () => {
    setSelectedQuestion(null);
    setAIAnswer(null);
    setShowGroupSelection(false);
  };

  const handleAskAI = async () => {
    if (!aiQuestion.trim()) return;

    setIsCheckingAI(true);

    try {
      // Check if AI can answer
      const checkResponse = await wikiApi.checkAICapability(aiQuestion);

      if (checkResponse.canAnswer) {
        // Get AI answer
        const response = await wikiApi.askAI(aiQuestion);
        setAIAnswer(response);
      } else {
        // AI cannot answer - show group selection
        setShowGroupSelection(true);
      }
    } catch (error) {
      console.error('Error asking AI:', error);
    } finally {
      setIsCheckingAI(false);
    }
  };

  const handlePostToGroup = async () => {
    if (!selectedGroup) return;

    const newQuestion = {
      title: aiQuestion,
      body: aiQuestion,
      domain: domains?.[0] || 'General',
      tags: [],
    };

    try {
      await wikiApi.postToGroup(selectedGroup.id, newQuestion);
      // Refresh questions list
      window.location.reload();
    } catch (error) {
      console.error('Error posting to group:', error);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'RESOLVED':
        return 'success';
      case 'IN_PROGRESS':
        return 'warning';
      case 'CLOSED':
        return 'error';
      default:
        return 'info';
    }
  };

  const getAvatarColor = (name: string) => {
    const colors = ['#6366f1', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      {/* Header */}
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1 }}>
            Knowledge Hub
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Ask AI, share knowledge, and collaborate with the data community
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAskDialogOpen(true)}>
          Ask Question
        </Button>
      </Box>

      {/* Stats Cards */}
      {stats && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <QuestionIcon sx={{ mr: 1, color: 'primary.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Questions
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.totalQuestions}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <ChatIcon sx={{ mr: 1, color: 'success.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Answers
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.totalAnswers}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <CheckCircleIcon sx={{ mr: 1, color: 'success.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Resolved
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.resolvedQuestions}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <VisibilityIcon sx={{ mr: 1, color: 'info.main' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Total Views
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {stats.totalViews.toLocaleString()}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Search and Filters */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="primary" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              fullWidth
              size="small"
              select
              label="Domain"
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
            >
              <MenuItem value="">All Domains</MenuItem>
              {domains?.map((domain) => (
                <MenuItem key={domain} value={domain}>
                  {domain}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              fullWidth
              size="small"
              select
              label="Tag"
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
            >
              <MenuItem value="">All Tags</MenuItem>
              {tags?.slice(0, 10).map((tag) => (
                <MenuItem key={tag} value={tag}>
                  {tag}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Questions List */}
      {isLoading ? (
        <Box sx={{ width: '100%', mt: 2 }}>
          <LinearProgress />
        </Box>
      ) : questions && questions.length > 0 ? (
        <Stack spacing={2}>
          {questions.map((question) => (
            <Card
              key={question.id}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  borderColor: 'primary.main',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                },
              }}
              onClick={() => handleQuestionClick(question)}
            >
              <CardContent>
                <Grid container spacing={2} alignItems="flex-start">
                  {/* Votes Section */}
                  <Grid item xs={1}>
                    <Box sx={{ textAlign: 'center', minWidth: 60 }}>
                      <Box sx={{ bgcolor: 'action.hover', borderRadius: 1, py: 0.5, mb: 0.5 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                          {question.votes}
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
                          votes
                        </Typography>
                      </Box>
                      <Box sx={{ bgcolor: 'action.hover', borderRadius: 1, py: 0.5 }}>
                        <Typography variant="body1" sx={{ fontWeight: 600, color: question.isAnswered ? 'success.main' : 'text.primary' }}>
                          {question.answerCount}
                        </Typography>
                        <Typography variant="caption" sx={{ fontSize: '0.65rem' }}>
                          answers
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  {/* Content Section */}
                  <Grid item xs={11}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        {question.isAnswered && (
                          <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20, verticalAlign: 'middle', mr: 1 }} />
                        )}
                        {question.title}
                      </Typography>
                      <Chip
                        label={question.status.replace('_', ' ')}
                        size="small"
                        color={getStatusColor(question.status) as any}
                      />
                    </Box>

                    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 1.5 }}>
                      {question.tags.slice(0, 4).map((tag: string) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
                      ))}
                      {question.tags.length > 4 && (
                        <Chip label={`+${question.tags.length - 4}`} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 22 }} />
                      )}
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: '0.875rem', color: 'text.secondary' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Avatar sx={{ width: 24, height: 24, fontSize: 12, bgcolor: getAvatarColor(question.author) }}>
                            {question.author.charAt(0).toUpperCase()}
                          </Avatar>
                          <Typography variant="body2">{question.author}</Typography>
                        </Box>
                        <Chip label={question.domain} size="small" variant="filled" sx={{ height: 18, fontSize: '0.7rem' }} />
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTimeIcon fontSize="small" />
                          <Typography variant="body2">{question.timeAgo}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <VisibilityIcon fontSize="small" />
                          <Typography variant="body2">{question.viewCount} views</Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : (
        <Box sx={{ textAlign: 'center', py: 12 }}>
          <QuestionIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
          <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
            No questions found
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Be the first to ask a question!
          </Typography>
        </Box>
      )}

      {/* Question Detail Dialog */}
      <Dialog open={!!selectedQuestion} onClose={handleCloseDialog} maxWidth="md" fullWidth scroll="paper">
        {questionDetails && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                <Avatar sx={{ width: 40, height: 40, bgcolor: getAvatarColor(questionDetails.author) }}>
                  {questionDetails.author.charAt(0).toUpperCase()}
                </Avatar>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                    {questionDetails.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {questionDetails.author}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      • {formatTimeAgo(questionDetails.createdAt)}
                    </Typography>
                  </Box>
                </Box>
                <IconButton onClick={handleCloseDialog} size="small">
                  ×
                </IconButton>
              </Box>
            </DialogTitle>

            <DialogContent>
              <Tabs value={questionTab} onChange={(_, newValue) => setQuestionTab(newValue)}>
                <Tab label="Question" />
                <Tab label={`Answers (${questionDetails.answerCount})`} />
              </Tabs>

              {/* Question Tab */}
              {questionTab === 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', mb: 2 }}>
                    {questionDetails.body}
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 2 }}>
                    {questionDetails.tags.map((tag) => (
                      <Chip key={tag} label={tag} size="small" variant="outlined" />
                    ))}
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button startIcon={<ThumbUpIcon />} variant="outlined" size="small">
                      Upvote ({questionDetails.votes})
                    </Button>
                    <Button startIcon={<ChatIcon />} variant="outlined" size="small">
                      Answer
                    </Button>
                  </Box>
                </Box>
              )}

              {/* Answers Tab */}
              {questionTab === 1 && (
                <Box sx={{ mt: 2 }}>
                  {questionDetails.answers && questionDetails.answers.length > 0 ? (
                    <Stack spacing={2}>
                      {questionDetails.answers.map((answer) => (
                        <Card key={answer.id} variant={answer.isAccepted ? "outlined" : "elevation"} sx={answer.isAccepted ? { borderColor: 'success.main', borderWidth: 2 } : {}}>
                          <CardContent>
                            {answer.isAccepted && (
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1, color: 'success.main' }}>
                                <CheckCircleIcon fontSize="small" />
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                  Accepted Answer
                                </Typography>
                              </Box>
                            )}

                            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                              <Avatar sx={{ width: 32, height: 32, bgcolor: getAvatarColor(answer.author) }}>
                                {answer.author.charAt(0).toUpperCase()}
                              </Avatar>
                              <Box>
                                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                  {answer.author}
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                  {formatTimeAgo(answer.createdAt)}
                                </Typography>
                              </Box>
                            </Box>

                            <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', mb: 2 }}>
                              {answer.body}
                            </Typography>

                            <Box sx={{ display: 'flex', gap: 2 }}>
                              <Button startIcon={<ThumbUpIcon />} size="small" sx={{ fontSize: '0.8rem' }}>
                                {answer.votes}
                              </Button>
                              <Button startIcon={<ChatIcon />} size="small" sx={{ fontSize: '0.8rem' }}>
                                Reply
                              </Button>
                            </Box>
                          </CardContent>
                        </Card>
                      ))}
                    </Stack>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        No answers yet. Be the first to answer!
                      </Typography>
                    </Box>
                  )}
                </Box>
              )}
            </DialogContent>
          </>
        )}
      </Dialog>

      {/* Enhanced Ask Question Dialog with AI */}
      <Dialog open={askDialogOpen} onClose={() => setAskDialogOpen(false)} maxWidth="md" fullWidth scroll="paper">
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <SmartToyIcon color="primary" />
            Ask AI or Post Question
          </Box>
        </DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            <AlertTitle>AI Assistant Available</AlertTitle>
            Try asking your question to our AI assistant first. If it cannot answer, you can post it to an expert group.
          </Alert>

          {!aiAnswer ? (
            <>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Your Question"
                placeholder="e.g., How do I handle PII data in the customer_master table?"
                value={aiQuestion}
                onChange={(e) => setAIQuestion(e.target.value)}
                sx={{ mb: 2 }}
              />

              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={<SmartToyIcon />}
                  onClick={handleAskAI}
                  disabled={!aiQuestion.trim() || isCheckingAI}
                  fullWidth
                >
                  {isCheckingAI ? 'Asking AI...' : 'Ask AI'}
                </Button>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  or
                </Typography>
                <Button
                  variant="outlined"
                  startIcon={<GroupIcon />}
                  onClick={() => setShowGroupSelection(true)}
                  disabled={!aiQuestion.trim()}
                >
                  Post to Group
                </Button>
              </Box>
            </>
          ) : (
            <>
              {aiAnswer.canAnswer && aiAnswer.answer ? (
                <Box sx={{ mt: 2 }}>
                  <Alert severity="success" sx={{ mb: 2 }}>
                    <AlertTitle>AI Answer</AlertTitle>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      {aiAnswer.answer.question}
                    </Typography>
                  </Alert>

                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      bgcolor: 'grey.50',
                      borderRadius: 2,
                      mb: 2,
                      whiteSpace: 'pre-wrap',
                      fontFamily: 'monospace',
                      fontSize: '0.875rem'
                    }}
                  >
                    {aiAnswer.answer.answer}
                  </Paper>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Confidence: <Chip label={aiAnswer.answer.confidence} size="small" color={aiAnswer.answer.confidence === 'HIGH' ? 'success' : 'warning'} />
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Related Articles:
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {aiAnswer.answer.relatedArticles.map((articleId) => (
                        <Chip
                          key={articleId}
                          label={`Article ${articleId}`}
                          size="small"
                          variant="outlined"
                          onClick={() => {
                            const question = questions?.find(q => q.id === articleId);
                            if (question) handleQuestionClick(question);
                          }}
                          sx={{ cursor: 'pointer' }}
                        />
                      ))}
                    </Stack>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                      Suggested Tags:
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {aiAnswer.answer.suggestedTags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                      ))}
                    </Stack>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button variant="outlined" onClick={() => setAIAnswer(null)}>
                      Ask Another Question
                    </Button>
                    <Button variant="contained" onClick={() => setAskDialogOpen(false)}>
                      Done
                    </Button>
                  </Box>
                </Box>
              ) : (
                <Box sx={{ mt: 2 }}>
                  <Alert severity="warning" sx={{ mb: 2 }}>
                    <AlertTitle>AI Cannot Answer</AlertTitle>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      {aiAnswer.message || 'AI cannot provide a confident answer to this question. Please post to an expert group for assistance.'}
                    </Typography>
                  </Alert>

                  <Typography variant="h6" sx={{ mb: 2 }}>
                    Select Expert Group
                  </Typography>

                  {groupsData?.groups.map((group: ExpertGroup) => (
                    <Card
                      key={group.id}
                      variant={selectedGroup?.id === group.id ? "outlined" : "elevation"}
                      onClick={() => setSelectedGroup(group)}
                      sx={{ mb: 1, cursor: 'pointer', border: selectedGroup?.id === group.id ? '2px solid' : '1px solid', borderColor: selectedGroup?.id === group.id ? 'primary.main' : 'divider' }}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <GroupIcon color="primary" />
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {group.name}
                          </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                          {group.description}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                          <Chip label={`${group.memberCount} members`} size="small" variant="outlined" />
                          <Chip label={`${group.questionCount} questions`} size="small" variant="outlined" />
                        </Box>
                      </CardContent>
                    </Card>
                  ))}

                  <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
                    <Button variant="outlined" onClick={() => setShowGroupSelection(false)}>
                      Back
                    </Button>
                    <Button
                      variant="contained"
                      startIcon={<SendIcon />}
                      onClick={handlePostToGroup}
                      disabled={!selectedGroup}
                    >
                      Post to Group
                    </Button>
                  </Box>
                </Box>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default KnowledgeWiki;
