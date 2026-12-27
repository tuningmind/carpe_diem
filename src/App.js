import React, { Component } from 'react'
import './App.css'

import Cards from './components/Cards'
import Display from './components/Display'
import Footer from './components/Footer'
import Hand from './components/Hand'
import Header from './components/Header'
import Instructions from './components/Instructions'
import NewHandButton from './components/NewHandButton'
import Trade from './components/Trade'
import Victory from './components/Victory'

class App extends Component {

  constructor(props) {
    super(props)
    this.state = {
      unused: [], // 
      used: [],
      hand: [],
      energy: 3,
      dollars: 8,
      time: 5,
      day: 0,
      victory: 0,
      msg: '',
      playableHand: true,
      gameover: false,
      offerTrade: false,
      showNewHandButton: false,
      showRules: false,
      card: {} 
    }
    this.applyCard = this.applyCard.bind(this)
    this.checkHandPlayability = this.checkHandPlayability.bind(this)
    this.isPlayableCard = this.isPlayableCard.bind(this)
    this.makeHand = this.makeHand.bind(this)
    this.showProspectivePoints = this.showProspectivePoints.bind(this)

    this.setCurrentCard = this.setCurrentCard.bind(this)
    this.setDollars= this.setDollars.bind(this)
    this.setEnergy = this.setEnergy.bind(this)
    this.setGameover = this.setGameover.bind(this)
    this.setHandPlayability = this.setHandPlayability.bind(this)
    this.setMessage = this.setMessage.bind(this)
    this.setNewHandButton = this.setNewHandButton.bind(this)
    this.setOfferTrade = this.setOfferTrade.bind(this)
    this.setShowRules = this.setShowRules.bind(this)
    this.setTime = this.setTime.bind(this)
  }

  applyCard(card) {
    const newTotals = this.showProspectivePoints(card)
    this.setState(newTotals)
  }

  /*
   * takes array of four card objects
   * uses isPlayableCard() method 
   * returns true if any cards are playable
   * returns false if no cards are playable
   */
  checkHandPlayability(hand) {
    // return false only if no cards are playable
    return hand.some(this.isPlayableCard) 
  }

  /*
   * stores in `unused` an array of 52 random numbers
   * uses makeHand() method to set initial value of `hand`
   */
  componentDidMount() {
    const unused = this.shuffledeck()
    this.setState({
      hand: this.makeHand(unused),
      msg: 'Seize the card'
    })
  }

  /*
   * Takes a card object and returns true if it is playable with the current
   * state of the game's dollars and energy, or false if not. 
   */
  isPlayableCard(card) {
    if (this.state.dollars + card.dollars - 4 < 0) {
      return false
    }
    else if (this.state.energy + card.energy - 1 < 0) {
      return false
    }
    else {
      return true
    }
  }
  
  /* 
   * takes the array of 52 numbers generate by shuffledeck
   * checks if the hand produced is playable then sets state for playableHand
   * updates this.state 
   * returns array of four card objects whose indexes are randomly generated
   */
  makeHand(deck) {
    const handNumbers = deck.slice(-4)
    const handArray = handNumbers.map((num) => Cards[num]) 
    const unused = deck.slice(0, deck.length -4)
    const handIsPlayable = this.checkHandPlayability(handArray)
    this.setHandPlayability(handIsPlayable)

    this.setState({
      hand: handArray,
      unused: unused,
      day: this.state.day + 1,
      msg: 'Seize another card',
      showNewHandButton: !handIsPlayable 
    })
    return handArray
  }

  // returns array of 52 random numbers
  shuffledeck() {
    let array = [] 
    for (let i = 0; i < 52; i++) {
      array.push(i)
    }
    let counter = array.length
    while (counter > 0) {
      let index = Math.floor(Math.random() * counter)
      counter--
      let temp = array[counter]
      array[counter] = array[index]
      array[index] = temp
    }
    return array
  }

  showProspectivePoints(card) {
    let prospectivePoints = {
      energy: this.state.energy + card.energy - 1,
      dollars: this.state.dollars + card.dollars - 4,
      time: 4 - this.state.hand.indexOf(card),
      victory: this.state.victory + card.victory,
      offerTrade: true,
      msg: ''
    }
    return prospectivePoints 
  }

  setCurrentCard(card) {
    this.setState({card: card})
  }

  setDollars(dollars) {
    this.setState({dollars: dollars})
  }

  setEnergy(energy) {
    this.setState({energy: energy})
  }

  setGameover() {
    this.setState({gameover: true})
  }

  setHandPlayability(playable) {
    this.setState({playableHand: playable})
  }

  setMessage(msg) {
    this.setState({msg: msg})
  }

  setNewHandButton(bool) {
    this.setState({showNewHandButton: bool})
  }

  setOfferTrade(bool) {
    this.setState({offerTrade: bool})
  }

  setShowRules() {
    this.setState({showRules: !this.state.showRules})
  }
  setTime(time) {
    this.setState({time: time})
  }

  render() {

    return (
      <div id='myapp'>
        <header>
          <Header />
        </header>
        <main>
          <Victory 
            gamestate={this.state} 
          />
          <div id='msg'>
            {this.state.msg}
          </div>
          <div id='gameboard'> 
            <Display gamestate={this.state} />
            <Hand 
              gamestate={this.state}
              applyCard={this.applyCard}
              setMessage={this.setMessage}
              isPlayableCard={this.isPlayableCard}
              checkHandPlayability={this.checkHandPlayability}
              showProspectivePoints={this.showProspectivePoints}
              setCurrentCard={this.setCurrentCard}
              setHandPlayability={this.setHandPlayability}
            />
          </div>
          <Trade 
            gamestate={this.state}
            setEnergy={this.setEnergy}
            setDollars={this.setDollars}
            setTime={this.setTime}
            setOfferTrade={this.setOfferTrade}
            setNewHandButton={this.setNewHandButton}
          />
          <NewHandButton 
			setMessage={this.setMessage}
			makeHand={this.makeHand}
			setGameover={this.setGameover}
			gamestate={this.state}
			setOfferTrade={this.setOfferTrade}
          />            
          <button id="rules" onClick={this.setShowRules}>Rules</button>
          <Instructions 
            gamestate={this.state}
          />
        </main>
        <footer>
          <Footer />
        </footer>
      </div>
    )
  }
}

export default App
