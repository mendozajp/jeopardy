
export type MediaType = String | File | Blob;

export interface Question {
    slides: Slide[]
}

interface Slide {
    contents: MediaType // we'll need a way to upload images, we can test with just strings for now
}


// First pass we plan on every question having 2 slides, we'll only start doing more
// later when we want to have multiple things per slide
// as with this setup only one thing can be input per slide. 


// with this setup you might create a question like so:
export const create_test_question = () => {
    const questionSlide: Slide = {
        contents: "What is the capital of Massachusettes?"
    }
    const answerSlide: Slide = {
        contents: "Boston"
    }
    const exampleQuestion: Question = {
        slides: [questionSlide, answerSlide]
    }

    return exampleQuestion
}
// populate everything with the above question

// So we'll need some way to prompt a user to enter the contents of 2 different slides. 
// We'll need a couple of components. 
// 1 to ingest the data, create that slide and set it within the function itself. 
// This needs to be able to show off the slide as an example. 
// 2 is to present it. That probably won't actually live here so I don't think we need to 
// worry about it here. That will live higher level in the presentation components. 

/*
So then what exactly are we making here? those base interfaces sure. 
is that all we need to make? should we not have edit and present components instead?
They would just be making these components. 

It might end up just being that we have a folder of interfaces that we mess around with 
Then we'll have the 2 main components that we work with. 
Those are probably better stated as overall states then anything. 

*/ 