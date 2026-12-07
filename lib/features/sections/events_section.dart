import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:visibility_detector/visibility_detector.dart';
import '../../core/constants/app_colors.dart';
import '../../core/constants/app_text_styles.dart';
import '../../core/constants/wedding_data.dart';
import '../../shared/widgets/glass_card.dart';
import '../../shared/widgets/luxury_button.dart';
import '../../shared/widgets/section_header.dart';

class EventsSection extends StatelessWidget {
  const EventsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).size.width < 768;
    return Padding(
      padding: EdgeInsets.symmetric(
        vertical: 80,
        horizontal: isMobile ? 20 : 60,
      ),
      child: Column(
        children: [
          const SectionHeader(
            punjabi: 'ਵਿਆਹ ਦੀਆਂ ਰਸਮਾਂ',
            title: 'Wedding Celebrations',
            subtitle: 'Six days of love, laughter, and sacred traditions.',
          ),
          const SizedBox(height: 48),
          LayoutBuilder(builder: (_, c) {
            final crossCount = c.maxWidth > 700 ? 2 : 1;
            return _Grid(events: kEvents, crossCount: crossCount);
          }),
        ],
      ),
    );
  }
}

class _Grid extends StatelessWidget {
  const _Grid({required this.events, required this.crossCount});
  final List<WeddingEvent> events;
  final int crossCount;

  @override
  Widget build(BuildContext context) {
    if (crossCount == 1) {
      return Column(
        children: [
          for (int i = 0; i < events.length; i++)
            Padding(
              padding: const EdgeInsets.only(bottom: 16),
              child: _EventCard(event: events[i], index: i),
            ),
        ],
      );
    }
    final rows = (events.length / 2).ceil();
    return Column(
      children: [
        for (int r = 0; r < rows; r++)
          Padding(
            padding: const EdgeInsets.only(bottom: 16),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (int c = 0; c < 2; c++) ...[
                  if (r * 2 + c < events.length)
                    Expanded(
                      child: _EventCard(event: events[r * 2 + c], index: r * 2 + c),
                    )
                  else
                    const Expanded(child: SizedBox()),
                  if (c == 0) const SizedBox(width: 16),
                ],
              ],
            ),
          ),
      ],
    );
  }
}

class _EventCard extends StatefulWidget {
  const _EventCard({required this.event, required this.index});
  final WeddingEvent event;
  final int index;

  @override
  State<_EventCard> createState() => _EventCardState();
}

class _EventCardState extends State<_EventCard> {
  bool _visible = false;
  bool _animated = false;
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    return VisibilityDetector(
      key: Key('event-${widget.index}'),
      onVisibilityChanged: (info) {
        if (info.visibleFraction > 0.15 && !_animated) {
          setState(() { _visible = true; _animated = true; });
        }
      },
      child: AnimatedOpacity(
        duration: 600.ms,
        opacity: _visible ? 1 : 0,
        child: AnimatedSlide(
          duration: 600.ms,
          curve: Curves.easeOut,
          offset: _visible ? Offset.zero : const Offset(0, 0.08),
          child: GlassCard(
            padding: EdgeInsets.zero,
            borderRadius: 20,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  height: 3,
                  decoration: BoxDecoration(
                    gradient: AppColors.goldGradient,
                    borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Text(widget.event.icon, style: const TextStyle(fontSize: 28)),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(widget.event.name, style: AppTextStyles.cardTitle),
                                Text(widget.event.namePunjabi,
                                    style: AppTextStyles.punjabi(
                                        size: 11,
                                        color: AppColors.gold.withValues(alpha: 0.6))),
                              ],
                            ),
                          ),
                          GestureDetector(
                            onTap: () => setState(() => _expanded = !_expanded),
                            child: Container(
                              width: 30,
                              height: 30,
                              decoration: BoxDecoration(
                                shape: BoxShape.circle,
                                color: AppColors.gold.withValues(alpha: 0.1),
                                border: Border.all(
                                    color: AppColors.gold.withValues(alpha: 0.25)),
                              ),
                              child: Icon(
                                _expanded ? Icons.expand_less : Icons.expand_more,
                                size: 16,
                                color: AppColors.gold,
                              ),
                            ),
                          ),
                        ],
                      ),

                      const SizedBox(height: 14),

                      _InfoRow(Icons.access_time_outlined, widget.event.time),
                      _InfoRow(Icons.calendar_today_outlined, widget.event.date),
                      _InfoRow(Icons.location_on_outlined, widget.event.venue),
                      _InfoRow(Icons.checkroom_outlined, widget.event.dressCode),

                      AnimatedCrossFade(
                        firstChild: const SizedBox.shrink(),
                        secondChild: Padding(
                          padding: const EdgeInsets.only(top: 12),
                          child: Container(
                            padding: const EdgeInsets.all(14),
                            decoration: BoxDecoration(
                              color: AppColors.bgSecondary.withValues(alpha: 0.5),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                  color: AppColors.gold.withValues(alpha: 0.15)),
                            ),
                            child: Text(widget.event.description,
                                style: AppTextStyles.body.copyWith(height: 1.7)),
                          ),
                        ),
                        crossFadeState: _expanded
                            ? CrossFadeState.showSecond
                            : CrossFadeState.showFirst,
                        duration: 300.ms,
                      ),

                      const SizedBox(height: 14),

                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          LuxuryButton(
                            label: 'Add to Calendar',
                            icon: Icons.calendar_today_outlined,
                            variant: LuxuryButtonVariant.ghost,
                            small: true,
                            onTap: () => _addToCalendar(widget.event),
                          ),
                          if (widget.event.mapsUrl != null)
                            LuxuryButton(
                              label: 'Directions',
                              icon: Icons.directions_outlined,
                              variant: LuxuryButtonVariant.ghost,
                              small: true,
                              onTap: () => _openMaps(widget.event.mapsUrl!),
                            ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  void _addToCalendar(WeddingEvent e) {
    final title  = Uri.encodeComponent('${e.name} – Simran & Harman Wedding');
    final loc    = Uri.encodeComponent('${e.venue}, ${e.venueAddress}');
    final desc   = Uri.encodeComponent(e.description);
    final url    = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=$title&location=$loc&details=$desc';
    launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
  }

  void _openMaps(String url) =>
      launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
}

class _InfoRow extends StatelessWidget {
  const _InfoRow(this.icon, this.text);
  final IconData icon;
  final String text;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, size: 13, color: AppColors.gold.withValues(alpha: 0.65)),
          const SizedBox(width: 8),
          Expanded(
            child: Text(text,
                style: AppTextStyles.ui(size: 12, color: AppColors.textMuted)),
          ),
        ],
      ),
    );
  }
}
