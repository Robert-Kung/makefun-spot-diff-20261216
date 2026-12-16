// Entry point: load the modules in dependency order, then open the first folio.
import { startDossierGame } from './engine.js';
import './forgers.js';
import './cases.js';
import './loupe.js';
import './stamp.js';
import './ui.js';
import './audio.js';
import './shots.js';
import './plates/index.js';

startDossierGame();
