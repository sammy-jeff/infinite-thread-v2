import '@testing-library/jest-dom'
import {render, screen} from '@testing-library/react'
import Login1 from './page'

describe('Sign-in level 1 page',()=>{
    it('renders a heading',()=>{
        render(<Login1/>)
        const heading = screen.getByRole('heading',{level:1})
        expect(heading).toBeInTheDocument()
    })
})