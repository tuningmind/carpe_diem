import React, { Component } from 'react'
import Card from './Card'

class Hand extends Component {

  render () {
    let hand = this.props.gamestate.hand
    let cardJsx = hand.map((card, i) => {
       return (
          <Card 
            className='card'
            key={i} 
            gamestate={this.props.gamestate}
            card={card}
            applyCard={this.props.applyCard}
            setMessage={this.props.setMessage}
            isPlayableCard={this.props.isPlayableCard}
            checkHandPlayability={this.props.checkHandPlayability}
            showProspectivePoints={this.props.showProspectivePoints}
            setCurrentCard={this.props.setCurrentCard}
            setHandPlayability={this.props.setHandPlayability}
          />
        )
      }
    )

    return (
      this.props.gamestate.gameover 
      ? 
        <div id='hand'></div>
      :
        <div id='hand'> {cardJsx} </div>
    )
  }
}
module.exports = Hand 
