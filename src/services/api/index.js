// Exporta todos os serviços da API

import authServiceImport from './authService';
export const authService = authServiceImport;
export { default as blogService } from './blogService';
export { default as commentService } from './commentService';
export { default as courseService } from './courseService';
export { default as donationService } from './doacaoService';
export { default as eventService } from './eventService';
export { default as volunteerService } from './volunteerService';