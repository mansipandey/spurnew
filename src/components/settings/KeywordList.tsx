'use client';

import type { FormEvent } from 'react';
import type { WordList } from '@/lib/types';
import { useDemo } from '../DemoProvider';

const MAX_WORD_LENGTH = 40;

interface Props {
  list: WordList;
  label: string;
  help: string;
}

/** Removable keyword chips with an input to add more (Enter works too). */
export function KeywordList({ list, label, help }: Props) {
  const { state, dispatch } = useDemo();
  const add = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    dispatch({ type: 'addWord', list, word: String(new FormData(form).get('word') ?? '') });
    form.reset();
  };
  return (
    <div className="field">
      <span>{label}</span>
      <div className="chips">
        {state.config[list].map((word, index) => (
          <button key={word} type="button" className={list === 'never' ? 'chip bad' : 'chip'}
            aria-label={`Remove ${word}`} onClick={() => dispatch({ type: 'removeWord', list, index })}>{word} ×</button>
        ))}
      </div>
      <form className="row" onSubmit={add}>
        <input type="text" name="word" maxLength={MAX_WORD_LENGTH} aria-label={`Add to ${label}`} placeholder="Type a word" />
        <button type="submit" className="btn">Add</button>
      </form>
      <small className="hint">{help}</small>
    </div>
  );
}
