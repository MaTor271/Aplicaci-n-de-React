import { useState } from 'react'
import './App.css'
import { TwitterFollowCard } from './TwitterFollowCard'

export function App() {
  //const formatUserName = (userName) => `@${userName}`
  return (
    <section className='App'>
      <TwitterFollowCard  isFollowing userName="midudev"> 
        Miguel Ángel Durán
      </TwitterFollowCard>

      <TwitterFollowCard isFollowing={false} userName="pheralb"> 
        Pablo Hernandez
      </TwitterFollowCard>

      <TwitterFollowCard isFollowing userName="serikkrauser" >
        Serik Krauser
      </TwitterFollowCard>
    </section>
  )
}


