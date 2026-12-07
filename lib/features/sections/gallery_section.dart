import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../shared/widgets/section_header.dart';

class GallerySection extends StatefulWidget {
  const GallerySection({super.key});

  @override
  State<GallerySection> createState() => _GallerySectionState();
}

class _GallerySectionState extends State<GallerySection> {
  int _selectedCategory = 0;

  final _categories = ['All', 'Mehendi', 'Sangeet', 'Ceremony', 'Reception'];

  final _items = [
    _GalleryItem('Mehendi', const Color(0xFFE8D5A3), '🌿', 'Mehendi Ceremony'),
    _GalleryItem('Sangeet', const Color(0xFFD4A8B0), '🎶', 'Sangeet Night'),
    _GalleryItem('Ceremony', const Color(0xFFB8C4D4), '🙏', 'Anand Karaj'),
    _GalleryItem('Reception', const Color(0xFFD4C4A8), '🥂', 'Grand Reception'),
    _GalleryItem('Mehendi', const Color(0xFFC8D4B8), '💐', 'Floral Decor'),
    _GalleryItem('Sangeet', const Color(0xFFD4B8C8), '💃', 'Dance Performance'),
    _GalleryItem('Ceremony', const Color(0xFFA8B8D4), '📿', 'Sacred Prayers'),
    _GalleryItem('Reception', const Color(0xFFD4C8A8), '✨', 'Couple Portraits'),
    _GalleryItem('Mehendi', const Color(0xFFB8D4C8), '🌸', 'Bride Getting Ready'),
  ];

  List<_GalleryItem> get _filtered => _selectedCategory == 0
      ? _items
      : _items.where((i) => i.category == _categories[_selectedCategory]).toList();

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 600;

    return Container(
      padding: EdgeInsets.symmetric(vertical: 80, horizontal: isMobile ? 20 : 60),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: [AppColors.bgPrimary, AppColors.bgSecondary, AppColors.bgPrimary],
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
        ),
      ),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਤਸਵੀਰਾਂ',
            title: 'Gallery',
            subtitle: 'Moments that tell our story.',
          ),
          const SizedBox(height: 32),

          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                for (int i = 0; i < _categories.length; i++)
                  Padding(
                    padding: const EdgeInsets.only(right: 10),
                    child: _FilterChip(
                      label: _categories[i],
                      selected: i == _selectedCategory,
                      onTap: () => setState(() => _selectedCategory = i),
                    ),
                  ),
              ],
            ),
          ),
          const SizedBox(height: 32),

          LayoutBuilder(builder: (_, c) {
            final cols = c.maxWidth > 900 ? 3 : (c.maxWidth > 600 ? 2 : 2);
            final colWidth = (c.maxWidth - (cols - 1) * 12) / cols;
            final filtered = _filtered;

            return Wrap(
              spacing: 12,
              runSpacing: 12,
              children: [
                for (int i = 0; i < filtered.length; i++)
                  GestureDetector(
                    onTap: () {},
                    child: _GalleryCard(
                      item: filtered[i],
                      width: colWidth,
                      height: colWidth * (i.isEven ? 1.2 : 0.9),
                    )
                        .animate()
                        .fadeIn(duration: 500.ms, delay: (i * 60).ms)
                        .scale(begin: const Offset(0.95, 0.95), end: const Offset(1, 1)),
                  ),
              ],
            );
          }),

          const SizedBox(height: 24),
          Text(
            'More memories coming soon — check back after the celebrations!',
            style: AppTextStyles.caption.copyWith(fontStyle: FontStyle.italic),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

class _FilterChip extends StatelessWidget {
  const _FilterChip({required this.label, required this.selected, required this.onTap});
  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: 250.ms,
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
        decoration: BoxDecoration(
          gradient: selected ? AppColors.goldGradient : null,
          color: selected ? null : Colors.white.withValues(alpha: 0.7),
          borderRadius: BorderRadius.circular(100),
          border: Border.all(
            color: selected ? Colors.transparent : AppColors.gold.withValues(alpha: 0.25),
          ),
          boxShadow: selected
              ? [BoxShadow(color: AppColors.gold.withValues(alpha: 0.3), blurRadius: 12)]
              : null,
        ),
        child: Text(
          label,
          style: AppTextStyles.ui(
            size: 12,
            weight: FontWeight.w500,
            color: selected ? const Color(0xFF1a0e03) : AppColors.textGold,
            letterSpacing: 1,
          ),
        ),
      ),
    );
  }
}

class _GalleryCard extends StatefulWidget {
  const _GalleryCard({required this.item, required this.width, required this.height});
  final _GalleryItem item;
  final double width, height;

  @override
  State<_GalleryCard> createState() => _GalleryCardState();
}

class _GalleryCardState extends State<_GalleryCard> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      child: AnimatedContainer(
        duration: 200.ms,
        width: widget.width,
        height: widget.height,
        transform: Matrix4.diagonal3Values(_hovered ? 1.02 : 1.0, _hovered ? 1.02 : 1.0, 1.0),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(16),
          gradient: LinearGradient(
            colors: [widget.item.color, widget.item.color.withValues(alpha: 0.7)],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          border: Border.all(
            color: _hovered ? AppColors.gold.withValues(alpha: 0.5) : Colors.white.withValues(alpha: 0.3),
            width: _hovered ? 1.5 : 1,
          ),
          boxShadow: [
            BoxShadow(
              color: widget.item.color.withValues(alpha: _hovered ? 0.4 : 0.15),
              blurRadius: _hovered ? 24 : 12,
              offset: const Offset(0, 6),
            ),
          ],
        ),
        clipBehavior: Clip.antiAlias,
        child: Stack(
          alignment: Alignment.center,
          children: [
            Text(widget.item.emoji, style: const TextStyle(fontSize: 40)),
            if (_hovered)
              Container(
                color: Colors.black.withValues(alpha: 0.2),
                child: Center(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(Icons.zoom_in, color: Colors.white, size: 24),
                      const SizedBox(height: 6),
                      Text(widget.item.label,
                          style: AppTextStyles.ui(size: 12, color: Colors.white, weight: FontWeight.w500)),
                    ],
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class _GalleryItem {
  const _GalleryItem(this.category, this.color, this.emoji, this.label);
  final String category, emoji, label;
  final Color color;
}
