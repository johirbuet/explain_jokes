import streamlit as st
from openai import OpenAI

import os

# Set up OpenAI API key

token = os.environ["GITHUB_TOKEN"]
endpoint = "https://models.github.ai/inference"
model_name = "openai/gpt-4o"

client = OpenAI(
    base_url=endpoint,
    api_key=token,
)

st.title("Explain Jokes with GPT-4")

joke = st.text_area("Enter a joke:", height=100)

if st.button("Explain Joke"):
    if joke:
        with st.spinner("Explaining..."):
            try:
                response = client.chat.completions.create(
                    model=model_name
                    ,
                    messages=[
                        {"role": "system", "content": "You are a helpful assistant that explains jokes."},
                        {"role": "user", "content": f"Explain this joke: {joke}"}
                    ]
                )
                explanation = response.choices[0].message.content
                st.success("Explanation:")
                st.write(explanation)
            except Exception as e:
                st.error(f"Error: {str(e)}")
    else:
        st.warning("Please enter a joke.")