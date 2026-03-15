import React ,{useEffect,useState} from 'react'
import Markdown from "react-markdown";
import note from '../../../public/note.txt';
import Window from './Window';
import "./note.scss"
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
const Note = ({ windowName, setWindowsState }) => {
  const [markdown, setMarkdown] = useState('');

  useEffect(() => {
    fetch(note)
      .then(response => response.text())
      .then(data => setMarkdown(data));
  }, []);

  return (
    <Window windowName={windowName} setWindowsState={setWindowsState}>
    <div className="note">
       { markdown ? <SyntaxHighlighter language='typescript' style={atelierDuneDark} >{markdown}</SyntaxHighlighter> : <p>Loading...</p> }
    </div>
    </Window>
   
  )
}

export default Note