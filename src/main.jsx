import React from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import {Router} from 'wouter';
import App from './App';
const element=document.getElementById('root');
const tree=<Router><App/></Router>;
if(element.hasChildNodes())hydrateRoot(element,tree);else createRoot(element).render(tree);
