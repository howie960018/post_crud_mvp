import { Component, OnInit } from '@angular/core';
import { Post } from './post.model';
import { PostService } from './post.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'Blog MVP';

  posts: Post[] = [];
  loading = false;
  error: string | null = null;

  editingPost: Post | null = null;
  formTitle = '';
  formContent = '';

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.loading = true;
    this.error = null;
    this.postService.getAll().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.loading = false;
      },
      error: () => {
        this.error = '載入文章失敗，請稍後再試';
        this.loading = false;
      },
    });
  }

  startCreate(): void {
    this.editingPost = null;
    this.formTitle = '';
    this.formContent = '';
  }

  startEdit(post: Post): void {
    this.editingPost = post;
    this.formTitle = post.title;
    this.formContent = post.content;
  }

  submitForm(): void {
    if (!this.formTitle.trim() || !this.formContent.trim()) {
      return;
    }

    const payload = {
      title: this.formTitle.trim(),
      content: this.formContent.trim(),
    };

    if (this.editingPost && this.editingPost.id != null) {
      this.postService.update(this.editingPost.id, payload).subscribe({
        next: () => {
          this.startCreate();
          this.loadPosts();
        },
      });
    } else {
      this.postService.create(payload).subscribe({
        next: () => {
          this.startCreate();
          this.loadPosts();
        },
      });
    }
  }

  delete(post: Post): void {
    if (post.id == null) {
      return;
    }
    if (!confirm('確定要刪除這篇文章嗎？')) {
      return;
    }
    this.postService.delete(post.id).subscribe({
      next: () => this.loadPosts(),
    });
  }
}
