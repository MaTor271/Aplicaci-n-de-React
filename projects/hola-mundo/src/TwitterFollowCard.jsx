import { useState } from 'react'


export function TwitterFollowCard({userName, children}) {
    const [isFollowing, setIsFollowing] = useState(false)

    const imageSrc = `https://unavatar.io/${userName}`
    const text = isFollowing ? 'Siguiendo' : 'Seguir'
    const buttonClassName = isFollowing
        ? 'tw-followCard-button is-following'
        : 'tw-followCard-button'
        
    const hadleClick = () => {
        setIsFollowing(!isFollowing)
    }

    return (
    <article className='tw-followCard'>
      <header className='tw-followCard-header'>
        <img 
        className='tw-followCard-avatar'
        src = {imageSrc} 
        alt="Avatar1" />
        <div className='tw-followCard-info'>
          <strong>{children}</strong>
          <span className= 'tw-followCard-infoUserName'>@{userName}</span>
        </div>
      </header>

      <aside>
        <button className={buttonClassName} onClick={hadleClick}>
            {text}
        </button>
      </aside>
    </article>
    )
}