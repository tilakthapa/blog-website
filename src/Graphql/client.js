// src/Graphql/client.js
import { GraphQLClient } from 'graphql-request'

// ✅ Use environment variables for endpoint & token (secure!)
const endpoint = import.meta.env.VITE_API_URL
const token = import.meta.env.VITE_API_TOKEN // optional if using private API

export const graphcms = new GraphQLClient(endpoint, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
})
