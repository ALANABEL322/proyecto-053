import express from 'express';
import Joi from 'joi';
import Parse from 'parse/node';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// Validation schemas
const videoCallSchema = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  description: Joi.string().max(1000),
  scheduledAt: Joi.date().iso().required(),
  duration: Joi.number().min(15).max(480).default(60), // 15 minutes to 8 hours
  participants: Joi.array().items(Joi.string()).min(1).required(),
  documentId: Joi.string().optional(),
  type: Joi.string().valid('consultation', 'signing', 'review', 'meeting').default('consultation')
});

// Get all video calls for user
router.get('/', authenticateToken, async (req: any, res, next) => {
  try {
    const { page = 1, limit = 10, status, upcoming } = req.query;
    
    const VideoCallClass = Parse.Object.extend('VideoCall');
    const query = new Parse.Query(VideoCallClass);
    
    // Filter by user participation
    query.equalTo('participants', req.user.userId);
    
    // Filter by status if provided
    if (status) {
      query.equalTo('status', status);
    }
    
    // Filter upcoming calls
    if (upcoming === 'true') {
      query.greaterThan('scheduledAt', new Date());
      query.ascending('scheduledAt');
    } else {
      query.descending('createdAt');
    }
    
    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    query.skip(skip);
    query.limit(parseInt(limit));
    
    // Include related data
    query.include('organizer');
    query.include('document');
    
    const calls = await query.find({ useMasterKey: true });
    const total = await query.count({ useMasterKey: true });
    
    const formattedCalls = calls.map(call => ({
      id: call.id,
      title: call.get('title'),
      description: call.get('description'),
      scheduledAt: call.get('scheduledAt'),
      duration: call.get('duration'),
      status: call.get('status'),
      type: call.get('type'),
      meetingUrl: call.get('meetingUrl'),
      recordingUrl: call.get('recordingUrl'),
      organizer: {
        id: call.get('organizer')?.id,
        name: call.get('organizer')?.get('name'),
        email: call.get('organizer')?.get('email')
      },
      participantCount: call.get('participants')?.length || 0,
      document: call.get('document') ? {
        id: call.get('document').id,
        title: call.get('document').get('title')
      } : null,
      createdAt: call.get('createdAt'),
      updatedAt: call.get('updatedAt')
    }));
    
    res.json({
      success: true,
      data: {
        calls: formattedCalls,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
    
  } catch (error) {
    next(error);
  }
});

// Get single video call
router.get('/:id', authenticateToken, async (req: any, res, next) => {
  try {
    const VideoCallClass = Parse.Object.extend('VideoCall');
    const query = new Parse.Query(VideoCallClass);
    query.include('organizer');
    query.include('document');
    
    const call = await query.get(req.params.id, { useMasterKey: true });
    
    if (!call) {
      return res.status(404).json({
        success: false,
        error: 'Videollamada no encontrada'
      });
    }
    
    // Check if user is participant
    const participants = call.get('participants') || [];
    if (!participants.includes(req.user.userId) && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'No tienes permisos para ver esta videollamada'
      });
    }
    
    res.json({
      success: true,
      data: {
        id: call.id,
        title: call.get('title'),
        description: call.get('description'),
        scheduledAt: call.get('scheduledAt'),
        duration: call.get('duration'),
        status: call.get('status'),
        type: call.get('type'),
        meetingUrl: call.get('meetingUrl'),
        recordingUrl: call.get('recordingUrl'),
        organizer: {
          id: call.get('organizer')?.id,
          name: call.get('organizer')?.get('name'),
          email: call.get('organizer')?.get('email')
        },
        participants: call.get('participants'),
        document: call.get('document') ? {
          id: call.get('document').id,
          title: call.get('document').get('title')
        } : null,
        notes: call.get('notes'),
        createdAt: call.get('createdAt'),
        updatedAt: call.get('updatedAt')
      }
    });
    
  } catch (error) {
    next(error);
  }
});

// Schedule new video call
router.post('/', authenticateToken, async (req: any, res, next) => {
  try {
    const { error, value } = videoCallSchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Datos inválidos',
        details: error.details[0].message
      });
    }
    
    const VideoCallClass = Parse.Object.extend('VideoCall');
    const call = new VideoCallClass();
    
    // Generate meeting URL (in production, integrate with video service like Zoom, Meet, etc.)
    const meetingId = Math.random().toString(36).substring(2, 15);
    const meetingUrl = `${process.env.FRONTEND_URL}/video-call/${meetingId}`;
    
    // Set call properties
    call.set('title', value.title);
    call.set('description', value.description);
    call.set('scheduledAt', new Date(value.scheduledAt));
    call.set('duration', value.duration);
    call.set('participants', value.participants);
    call.set('organizer', req.user.userId);
    call.set('status', 'scheduled');
    call.set('type', value.type);
    call.set('meetingUrl', meetingUrl);
    call.set('meetingId', meetingId);
    
    if (value.documentId) {
      const DocumentClass = Parse.Object.extend('Document');
      const document = await new Parse.Query(DocumentClass).get(value.documentId, { useMasterKey: true });
      call.set('document', document);
    }
    
    const savedCall = await call.save(null, { useMasterKey: true });
    
    // TODO: Send email notifications to participants
    // TODO: Create calendar events
    
    res.status(201).json({
      success: true,
      message: 'Videollamada programada exitosamente',
      data: {
        id: savedCall.id,
        title: savedCall.get('title'),
        scheduledAt: savedCall.get('scheduledAt'),
        duration: savedCall.get('duration'),
        meetingUrl: savedCall.get('meetingUrl'),
        status: savedCall.get('status'),
        createdAt: savedCall.get('createdAt')
      }
    });
    
  } catch (error) {
    next(error);
  }
});

// Update video call status
router.patch('/:id/status', authenticateToken, async (req: any, res, next) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['scheduled', 'active', 'completed', 'cancelled'];
    
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Estado inválido'
      });
    }
    
    const VideoCallClass = Parse.Object.extend('VideoCall');
    const query = new Parse.Query(VideoCallClass);
    const call = await query.get(req.params.id, { useMasterKey: true });
    
    if (!call) {
      return res.status(404).json({
        success: false,
        error: 'Videollamada no encontrada'
      });
    }
    
    // Check permissions (organizer, participants, or admin)
    const participants = call.get('participants') || [];
    const isOrganizer = call.get('organizer') === req.user.userId;
    const isParticipant = participants.includes(req.user.userId);
    const isAdmin = req.user.role === 'admin';
    
    if (!isOrganizer && !isParticipant && !isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'No tienes permisos para modificar esta videollamada'
      });
    }
    
    call.set('status', status);
    
    if (status === 'active') {
      call.set('startedAt', new Date());
    } else if (status === 'completed') {
      call.set('endedAt', new Date());
    }
    
    const updatedCall = await call.save(null, { useMasterKey: true });
    
    res.json({
      success: true,
      message: 'Estado actualizado exitosamente',
      data: {
        id: updatedCall.id,
        status: updatedCall.get('status'),
        startedAt: updatedCall.get('startedAt'),
        endedAt: updatedCall.get('endedAt'),
        updatedAt: updatedCall.get('updatedAt')
      }
    });
    
  } catch (error) {
    next(error);
  }
});

// Add meeting notes
router.post('/:id/notes', authenticateToken, async (req: any, res, next) => {
  try {
    const { notes } = req.body;
    
    if (!notes || typeof notes !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Las notas son requeridas'
      });
    }
    
    const VideoCallClass = Parse.Object.extend('VideoCall');
    const query = new Parse.Query(VideoCallClass);
    const call = await query.get(req.params.id, { useMasterKey: true });
    
    if (!call) {
      return res.status(404).json({
        success: false,
        error: 'Videollamada no encontrada'
      });
    }
    
    // Check permissions
    const participants = call.get('participants') || [];
    const isOrganizer = call.get('organizer') === req.user.userId;
    const isParticipant = participants.includes(req.user.userId);
    
    if (!isOrganizer && !isParticipant) {
      return res.status(403).json({
        success: false,
        error: 'No tienes permisos para agregar notas a esta videollamada'
      });
    }
    
    // Add note with author information
    const existingNotes = call.get('notes') || [];
    const newNote = {
      content: notes,
      author: req.user.userId,
      createdAt: new Date()
    };
    
    call.set('notes', [...existingNotes, newNote]);
    const updatedCall = await call.save(null, { useMasterKey: true });
    
    res.json({
      success: true,
      message: 'Nota agregada exitosamente',
      data: {
        noteId: newNote.createdAt.getTime(),
        content: notes,
        createdAt: newNote.createdAt
      }
    });
    
  } catch (error) {
    next(error);
  }
});

export default router;
