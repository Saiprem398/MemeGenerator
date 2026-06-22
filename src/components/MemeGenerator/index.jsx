import {Component} from 'react'
import './index.css'

const fontSizesOptionsList = [
  {optionId: '8', displayText: '8'},
  {optionId: '12', displayText: '12'},
  {optionId: '16', displayText: '16'},
  {optionId: '20', displayText: '20'},
  {optionId: '24', displayText: '24'},
  {optionId: '28', displayText: '28'},
  {optionId: '32', displayText: '32'},
]

class MemeGenerator extends Component {
  state = {
    imageUrl: '',
    topText: '',
    bottomText: '',
    fontSize: '8',
    isGenerated: false,
  }

  onChangeImageUrl = event => {
    this.setState({imageUrl: event.target.value})
  }

  onChangeTopText = event => {
    this.setState({topText: event.target.value})
  }

  onChangeBottomText = event => {
    this.setState({bottomText: event.target.value})
  }

  onChangeFontSize = event => {
    this.setState({fontSize: event.target.value})
  }

  onGenerate = event => {
    event.preventDefault()
    this.setState({isGenerated: true})
  }

  render() {
    const {imageUrl, topText, bottomText, fontSize, isGenerated} = this.state

    return (
      <div className="main-container">
        <form className="form-container" onSubmit={this.onGenerate}>
          <h1 className="heading">Meme Generator</h1>

          <label htmlFor="imageUrl" className="label">
            Image URL
          </label>
          <input
            id="imageUrl"
            type="text"
            className="input"
            placeholder="Enter Image URL"
            value={imageUrl}
            onChange={this.onChangeImageUrl}
          />

          <label htmlFor="topText" className="label">
            Top Text
          </label>
          <input
            id="topText"
            type="text"
            className="input"
            placeholder="Enter Top Text"
            value={topText}
            onChange={this.onChangeTopText}
          />

          <label htmlFor="bottomText" className="label">
            Bottom Text
          </label>
          <input
            id="bottomText"
            type="text"
            className="input"
            placeholder="Enter Bottom Text"
            value={bottomText}
            onChange={this.onChangeBottomText}
          />

          <label htmlFor="fontSize" className="label">
            Font Size
          </label>

          <select
            id="fontSize"
            className="select"
            value={fontSize}
            onChange={this.onChangeFontSize}
          >
            {fontSizesOptionsList.map(each => (
              <option key={each.optionId} value={each.optionId}>
                {each.displayText}
              </option>
            ))}
          </select>

          <button type="submit" className="button">
            Generate
          </button>
        </form>

        {isGenerated && (
          <div
            data-testid="meme"
            className="meme-container"
            style={{
              backgroundImage: `url(${imageUrl})`,
            }}
          >
            <p
              className="meme-text"
              style={{fontSize: `${fontSize}px`}}
            >
              {topText}
            </p>

            <p
              className="meme-text"
              style={{fontSize: `${fontSize}px`}}
            >
              {bottomText}
            </p>
          </div>
        )}
      </div>
    )
  }
}

export default MemeGenerator