package com.howie.demo.service;

import com.howie.demo.model.Post;
import com.howie.demo.repository.PostRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostService {

    private final PostRepository postRepository;

    public PostService(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    public List<Post> getAll() {
        return postRepository.findAll();
    }

    public Post getById(Long id) {
        return postRepository.findById(id).orElse(null);
    }

    public Post create(Post post) {
        post.setId(null);
        return postRepository.save(post);
    }

    public Post update(Long id, Post updated) {
        return postRepository.findById(id)
                .map(existing -> {
                    existing.setTitle(updated.getTitle());
                    existing.setContent(updated.getContent());
                    return postRepository.save(existing);
                })
                .orElse(null);
    }

    public boolean delete(Long id) {
        if (!postRepository.existsById(id)) {
            return false;
        }
        postRepository.deleteById(id);
        return true;
    }
}
